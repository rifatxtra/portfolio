<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FeaturedWork extends Model
{
    use HasFactory;

    protected $table = 'featured_work';

    protected $fillable = [
        'name',
        'date',
        'description',
        'image',
        'link',
        'status',
    ];

    /**
     * A Featured Work can have many technologies.
     */
    public function technologies()
    {
        return $this->hasMany(FeaturedTech::class, 'featured_work_id');
    }
}
