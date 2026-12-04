<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CourseController;
use App\Http\Controllers\Api\EnrollmentController;
use App\Http\Controllers\Api\CourseProgressController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\RoadmapController;
use App\Http\Controllers\RoadmapStepCompletionController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\WishlistController;
use App\Http\Controllers\Api\AdminDashboardController;
use App\Http\Controllers\Api\AdminStudentController;
use App\Http\Controllers\Api\AdminCourseController;
use App\Http\Controllers\Api\AdminCourseMaterialController;
use Illuminate\Support\Facades\DB;



Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/courses', [CourseController::class, 'index']);
Route::get('/courses/search', [CourseController::class, 'search']);
Route::get('/courses/{id}', [CourseController::class, 'show']);
Route::get('/categories', [CourseController::class, 'categories']);
Route::get('/roadmaps', [RoadmapController::class, 'index']);
Route::get('/roadmaps/{id}', [RoadmapController::class, 'show']);
Route::get('/roadmaps/{id}/steps', [RoadmapController::class, 'steps']);
Route::post('/contact', [ContactMessageController::class, 'store']);
Route::get('/courses/{courseId}/reviews', [ReviewController::class, 'index']);
Route::get('/courses/{courseId}/rating-summary', [ReviewController::class, 'ratingSummary']);
Route::get('/courses/{courseId}/rating-distribution',[ReviewController::class, 'ratingDistribution']    );

Route::post('/courses/{courseId}/enroll', [EnrollmentController::class, 'store'])
    ->middleware('auth:sanctum');


Route::get('/my-courses', [EnrollmentController::class, 'myCourses'])
    ->middleware('auth:sanctum');


Route::get('/my-courses/{courseId}/progress', [CourseProgressController::class, 'show'])
    ->middleware('auth:sanctum');


Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth:sanctum');


    Route::put('/my-courses/{courseId}/progress', [CourseProgressController::class, 'update'])
    ->middleware('auth:sanctum');

    // Dashboard
    Route::get('/dashboard/stats', [DashboardController::class, 'stats'])
    ->middleware('auth:sanctum');

    Route::post('/roadmap-steps/{id}/complete', [RoadmapStepCompletionController::class, 'complete'])
    ->middleware('auth:sanctum');

    Route::delete('/roadmap-steps/{id}/complete', [RoadmapStepCompletionController::class, 'undo'])
    ->middleware('auth:sanctum');

    Route::get('/roadmaps/{roadmapId}/my-progress', [RoadmapStepCompletionController::class, 'myProgress'])
    ->middleware('auth:sanctum');

    Route::get('/my-contact-messages', [ContactMessageController::class, 'index'])
    ->middleware('auth:sanctum');


    // Admin Group route 
    Route::middleware(['auth:sanctum', 'admin'])->group(function () {
        Route::get('/admin/contact-messages', [ContactMessageController::class, 'adminIndex']);
        Route::put('/admin/contact-messages/{id}/status', [ContactMessageController::class, 'updateStatus']);
        Route::delete('/admin/contact-messages/{id}',[ContactMessageController::class, 'destroy']);
        Route::get('/admin/dashboard', [AdminDashboardController::class, 'index']);
        Route::get('/admin/students', [AdminStudentController::class, 'index']);
        Route::get('/admin/students/{id}', [AdminStudentController::class, 'show']);
        Route::patch('/admin/students/{id}/status', [AdminStudentController::class, 'updateStatus']);
        Route::get('/admin/students/{id}/progress',[AdminStudentController::class, 'learningProgress']);
        Route::get('/admin/courses', [AdminCourseController::class, 'index']);
        Route::post('/admin/courses', [AdminCourseController::class, 'store']);
        Route::put('/admin/courses/{id}', [AdminCourseController::class, 'update']);
        Route::delete('/admin/courses/{id}', [AdminCourseController::class, 'destroy']);
        Route::get('/admin/courses/{id}', [AdminCourseController::class, 'show']);

        Route::get('/admin/courses/{courseId}/materials',[AdminCourseMaterialController::class, 'index']);
        Route::post('/admin/courses/{courseId}/materials',[AdminCourseMaterialController::class, 'store']);
        Route::put('/admin/course-materials/{id}',[AdminCourseMaterialController::class, 'update']);
        Route::delete('/admin/course-materials/{id}',[AdminCourseMaterialController::class, 'destroy']);
    });


    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/profile', [ProfileController::class, 'show']);
        Route::put('/profile', [ProfileController::class, 'update']);
        Route::post('/profile/avatar', [ProfileController::class, 'uploadAvatar']);
        Route::delete('/profile/avatar', [ProfileController::class, 'deleteAvatar']);

        Route::post('/courses/{courseId}/reviews', [ReviewController::class, 'store']);
        Route::put('/reviews/{id}', [ReviewController::class, 'update']);
        Route::delete('/reviews/{id}', [ReviewController::class, 'destroy']);

        Route::get('/my-wishlist', [WishlistController::class, 'index']);
        Route::post('/courses/{courseId}/wishlist', [WishlistController::class, 'store']);
        Route::delete('/courses/{courseId}/wishlist', [WishlistController::class, 'destroy']);
    });

    


Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/db-test', function () {
    try {
        DB::connection()->getPdo();

        return response()->json([
            'success' => true,
            'message' => 'Database connected successfully!',
            'database' => DB::connection()->getDatabaseName()
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Database connection failed!',
            'error' => $e->getMessage()
        ], 500);
    }
});
