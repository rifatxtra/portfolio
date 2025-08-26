<?php

use App\Mail\ContactFormMail;
use App\Models\ContactForm;
use App\Models\FeaturedWork;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;



Route::get('/', function () {
    $featureWorks = FeaturedWork::with('technologies')->get();
    $projects = Project::with('technologies')->orderBy('id', 'desc')->get();
    return Inertia::render('Public/Home/Home', [
        'featureWorks' => $featureWorks,
        'projects' => $projects,
    ]);
});

Route::post('/contact-form-submit', function (Request $request) {
    // Validate input
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|max:255',
        'subject' => 'required|string|max:255',
        'message' => 'required|string',
    ]);

    try {
        // Start DB transaction
        DB::beginTransaction();

        // Store contact form
        $contact = ContactForm::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => $validated['subject'],
            'message' => $validated['message'],
        ]);

        if (!$contact) {
            DB::rollBack();
            return response()->json(['status' => 'error', 'message' => 'Failed to save form!'], 500);
        }

        // Send email to admin
        $adminSubject = "Contact Form Submission: " . $validated['subject'];
        $adminBody = "Name: {$validated['name']}\nEmail: {$validated['email']}\nMessage: {$validated['message']}";
        Mail::to('1officialririfat@gmail.com')->send(new ContactFormMail($adminSubject, $adminBody));

        // Send acknowledgment to user
        $userSubject = "Contact Form Submission Received";
        $userBody = "Dear {$validated['name']},\n\nThank you for reaching out! We have received your message and will get back to you shortly.\n\nBest regards,\nYour Team";
        Mail::to($validated['email'])->send(new ContactFormMail($userSubject, $userBody));

        // Commit transaction
        DB::commit();

        return back()->with('success', 'Form submitted successfully!');

    } catch (\Exception $e) {
        // Rollback if any error occurs
        DB::rollBack();
        return response()->json([
            'status' => 'error',
            'message' => 'Failed to submit form!',
            'error' => $e->getMessage() 
        ], 500);
    }
});

require __DIR__ . '/auth.php';
