package com.final_backend.final_backend.services.impl;
import java.util.List;
import java.util.Optional;

import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Project;
import com.final_backend.final_backend.entities.Team;
import com.final_backend.final_backend.exceptions.NotFoundException;
import com.final_backend.final_backend.mappers.ProjectMapper;
import com.final_backend.final_backend.repositories.ProjectRepository;
import com.final_backend.final_backend.repositories.TeamRepository;
import com.final_backend.final_backend.services.TeamService;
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
	private final TeamService teamService;
	private final TeamRepository teamRepository;

	@Override
	public List<ProjectResponseDto> getAllProjectsByTeamId(Long teamId) {
		return projectMapper.entitiesToDtos(projectRepository.findAllProjectsByTeamId(teamId));
	}

	@Override
	public ProjectResponseDto createProject(ProjectRequestDto projectRequestDto) {
//		TeamResponseDto team = teamService.findById(projectRequestDto.getTeamId());

		Optional<Team> team = teamRepository.findTeamById(projectRequestDto.getTeamId());
		if (team.isEmpty()) {
			throw new NotFoundException("team not found.");
		}
		Project project = new Project();
		project.setName(projectRequestDto.getName());
		project.setDescription(projectRequestDto.getDescription());
		project.setTeam(team.get());
		project.setActive(projectRequestDto.isActive());

		return projectMapper.entityToDto(projectRepository.saveAndFlush(project));
	}

	@Override
	public ProjectResponseDto editProject(ProjectRequestDto projectRequestDto, Long projectId) {
		Optional<Team> team = teamRepository.findTeamById(projectRequestDto.getTeamId());
		if (team.isEmpty()) {
			throw new NotFoundException("User not found.");
		}
		Project project = projectRepository.findProjectById(projectId);
		project.setName(projectRequestDto.getName());
		project.setDescription(projectRequestDto.getDescription());
		project.setTeam(team.get());
		project.setActive(projectRequestDto.isActive());

		return projectMapper.entityToDto(projectRepository.saveAndFlush(project));
	}
    
}