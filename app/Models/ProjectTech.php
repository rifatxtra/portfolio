<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProjectTech extends Model
{
    use HasFactory;

    protected $table = 'project_tech';

    protected $fillable = [
        'project_id',
        'name',
    ];

    /**
     * Each technology belongs to a project.
     */
    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id');
    }
}
