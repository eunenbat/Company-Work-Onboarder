package com.final_backend.final_backend.services;

/*
* /projects endpoints
*
* /projects - GET - returns all projects associated with team
* /projects - POST - create project
* /projects - PATCH - edit project
* 
*
* */

import com.final_backend.final_backend.dtos.ProjectRequestDto;
import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.dtos.TeamResponseDto;

import java.util.List;

public interface ProjectService {
    List<ProjectResponseDto> getAllProjectsByTeamId(Long teamId);
    ProjectResponseDto createProject(ProjectRequestDto projectRequestDto);
    ProjectResponseDto editProject(ProjectRequestDto projectRequestDto, Long projectId);

}