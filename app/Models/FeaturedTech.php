<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FeaturedTech extends Model
{
    use HasFactory;

    protected $table = 'featured_tech';

    protected $fillable = [
        'featured_work_id',
        'name',
    ];

    /**
     * Each technology belongs to a featured work.
     */
    public function featuredWork()
    {
        return $this->belongsTo(FeaturedWork::class, 'featured_work_id');
    }
}
