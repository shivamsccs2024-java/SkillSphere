<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\CourseMaterial;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AdminCourseMaterialController extends Controller
{
    // Get materials by course
    public function index($courseId)
    {
        $course = Course::findOrFail($courseId);

        $materials = $course->materials()->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $materials
        ]);
    }

    // Add course material
    public function store(Request $request, $courseId)
    {
        Course::findOrFail($courseId);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'youtube_url' => 'nullable|url|max:2000',
            'pdf' => 'nullable|mimes:pdf|max:10240',
        ]);

        if (empty($validated['youtube_url']) && !$request->hasFile('pdf')) {
            return response()->json([
                'success' => false,
                'message' => 'Please provide a YouTube URL or PDF file.'
            ], 422);
        }

        $pdfPath = null;

        if ($request->hasFile('pdf')) {
            $pdfPath = $request->file('pdf')->store(
                'course-materials',
                'public'
            );
        }

        $material = CourseMaterial::create([
            'course_id' => $courseId,
            'title' => $validated['title'],
            'youtube_url' => $validated['youtube_url'] ?? null,
            'pdf_path' => $pdfPath,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Course material added successfully.',
            'data' => $material
        ], 201);
    }

    // Update course material
    public function update(Request $request, $id)
    {
        $material = CourseMaterial::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'youtube_url' => 'nullable|url|max:2000',
            'pdf' => 'nullable|mimes:pdf|max:10240',
        ]);

        if (
            empty($validated['youtube_url']) &&
            !$request->hasFile('pdf') &&
            !$material->pdf_path
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Please provide a YouTube URL or PDF file.'
            ], 422);
        }

        if ($request->hasFile('pdf')) {
            if ($material->pdf_path) {
                Storage::disk('public')->delete($material->pdf_path);
            }

            $material->pdf_path = $request->file('pdf')->store(
                'course-materials',
                'public'
            );
        }

        $material->title = $validated['title'];
        $material->youtube_url = $validated['youtube_url'] ?? null;
        $material->save();

        return response()->json([
            'success' => true,
            'message' => 'Course material updated successfully.',
            'data' => $material
        ]);
    }

    // Delete course material
    public function destroy($id)
    {
        $material = CourseMaterial::findOrFail($id);

        if ($material->pdf_path) {
            Storage::disk('public')->delete($material->pdf_path);
        }

        $material->delete();

        return response()->json([
            'success' => true,
            'message' => 'Course material deleted successfully.'
        ]);
    }
}
