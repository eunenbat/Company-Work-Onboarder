package com.final_backend.final_backend.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.final_backend.final_backend.dtos.ProjectRequestDto;
import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.services.ProjectService;

import lombok.RequiredArgsConstructor;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/projects")
public class ProjectController {

  private final ProjectService projectService;

  @PostMapping
  public ProjectResponseDto createProject(@RequestBody ProjectRequestDto createProjectRequestDto) {
    return projectService.createProject(createProjectRequestDto);
  }

  @PatchMapping("/@{project}")
  public ProjectResponseDto editProject(@RequestBody ProjectRequestDto projectRequestDto, @PathVariable Long project) {
    return projectService.editProject(projectRequestDto, project);
  }

  @GetMapping("/team/{teamId}")
  public List<ProjectResponseDto> getProjectsByTeamId(@PathVariable Long teamId) {
    return projectService.getAllProjectsByTeamId(teamId);
  }
}