package com.final_backend.final_backend.services.impl;
import java.util.List;

import org.springframework.stereotype.Service;

import com.final_backend.final_backend.dtos.ProjectRequestDto;
import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.services.ProjectService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

	@Override
	public List<ProjectResponseDto> getAllProjectsByTeam(Long teamId) {
		// TODO Auto-generated method stub
		throw new UnsupportedOperationException("Unimplemented method 'getAllProjectsByTeam'");
	}

	@Override
	public ProjectResponseDto createProject(ProjectRequestDto projectRequestDto) {
		// TODO Auto-generated method stub
		throw new UnsupportedOperationException("Unimplemented method 'createProject'");
	}

	@Override
	public ProjectResponseDto editProject(ProjectRequestDto projectRequestDto, Long projectId) {
		// TODO Auto-generated method stub
		throw new UnsupportedOperationException("Unimplemented method 'editProject'");
	}
    
}