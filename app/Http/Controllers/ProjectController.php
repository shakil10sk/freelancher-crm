<?php

namespace App\Http\Controllers;

use App\Enums\ProjectStatus;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Client;
use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index(Request $request)
    {
        $query = Project::query()
            ->with('client:id,name,company')
            ->withCount('invoices');

        if ($status = $request->input('status')) {
            $query->where('status', $status);
        }

        if ($clientId = $request->input('client_id')) {
            $query->where('client_id', $clientId);
        }

        if ($search = trim((string) $request->input('search'))) {
            $query->where('name', 'like', "%{$search}%");
        }

        $projects = $query->orderByDesc('created_at')->paginate(15)->withQueryString();

        return Inertia::render('Projects/Index', [
            'projects' => $projects,
            'filters' => [
                'search' => $request->input('search', ''),
                'status' => $request->input('status', ''),
                'client_id' => $request->input('client_id', ''),
            ],
            'statusOptions' => ProjectStatus::options(),
            'clients' => Client::active()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function create(Request $request)
    {
        return Inertia::render('Projects/Create', [
            'statusOptions' => ProjectStatus::options(),
            'clients' => Client::active()->orderBy('name')->get(['id', 'name']),
            'preselectedClientId' => $request->integer('client_id') ?: null,
        ]);
    }

    public function store(StoreProjectRequest $request)
    {
        Project::create($request->validated());

        return redirect()->route('projects.index')->with('success', 'Project created.');
    }

    public function show(Project $project)
    {
        $project->load([
            'client:id,name,company',
            'invoices' => fn ($q) => $q->orderByDesc('issue_date'),
        ]);

        return Inertia::render('Projects/Show', [
            'project' => $project,
        ]);
    }

    public function edit(Project $project)
    {
        return Inertia::render('Projects/Edit', [
            'project' => $project,
            'statusOptions' => ProjectStatus::options(),
            'clients' => Client::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(UpdateProjectRequest $request, Project $project)
    {
        $project->update($request->validated());

        return redirect()->route('projects.show', $project)->with('success', 'Project updated.');
    }

    public function destroy(Project $project)
    {
        if ($project->invoices()->exists()) {
            return back()->with('error', 'Cannot delete a project with invoices.');
        }

        $project->delete();

        return redirect()->route('projects.index')->with('success', 'Project deleted.');
    }
}
