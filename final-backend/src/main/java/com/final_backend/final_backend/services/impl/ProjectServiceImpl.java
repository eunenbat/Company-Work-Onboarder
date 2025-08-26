package com.final_backend.final_backend.services.impl;
import java.util.List;

import com.final_backend.final_backend.entities.Project;
import com.final_backend.final_backend.mappers.ProjectMapper;
import com.final_backend.final_backend.repositories.ProjectRepository;
import org.springframework.stereotype.Service;

import com.final_backend.final_backend.dtos.ProjectRequestDto;
import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.services.ProjectService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

	private final ProjectRepository projectRepository;
	private final ProjectMapper projectMapper;

	@Override
	public List<ProjectResponseDto> getAllProjectsByTeamId(Long teamId) {
		return projectMapper.entitiesToDtos(projectRepository.findAllProjectsByTeamId(teamId));
	}

	@Override
	public ProjectResponseDto createProject(ProjectRequestDto projectRequestDto) {
		Project project = new Project();
		project.setName(projectRequestDto.getName());
		project.setDescription(projectRequestDto.getDescription());
		project.setTeam(projectRequestDto.getTeam());
		project.setActive(projectRequestDto.isActive());

		return projectMapper.entityToDto(projectRepository.saveAndFlush(project));
	}

	@Override
	public ProjectResponseDto editProject(ProjectRequestDto projectRequestDto, Long projectId) {
		Project project = projectRepository.findProjectById(projectId);
		project.setName(projectRequestDto.getName());
		project.setDescription(projectRequestDto.getDescription());
		project.setTeam(projectRequestDto.getTeam());
		project.setActive(projectRequestDto.isActive());

		return projectMapper.entityToDto(projectRepository.saveAndFlush(project));
	}
    
}