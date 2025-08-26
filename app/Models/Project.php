<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $table = 'projects';

    protected $fillable = [
        'name',
        'description',
        'link',
        'github',
        'date',
        'status',
    ];

    /**
     * A project can have many technologies.
     */
    public function technologies()
    {
        return $this->hasMany(ProjectTech::class, 'project_id');
    }
}
