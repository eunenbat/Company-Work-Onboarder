package com.final_backend.final_backend.services.impl;
import com.final_backend.final_backend.exceptions.NotFoundException;
import com.final_backend.final_backend.mappers.TeamMapper;
import com.final_backend.final_backend.repositories.TeamRepository;
import org.springframework.stereotype.Service;

import com.final_backend.final_backend.services.TeamService;

import lombok.RequiredArgsConstructor;
import java.util.List;

import com.final_backend.final_backend.dtos.TeamRequestDto;
import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Team;
import java.util.ArrayList;
import java.util.Optional;

import com.final_backend.final_backend.entities.User;

@Service
@RequiredArgsConstructor
public class TeamServiceImpl implements TeamService {

    private final TeamRepository teamRepository;
    private final TeamMapper teamMapper;

    @Override
    public List<TeamResponseDto> getTeamsByCompanyId(Long companyId) {
        return teamMapper.entitiesToDtos(teamRepository.findTeamsByCompanyId(companyId));
    }

	@Override
	public TeamResponseDto createTeam(TeamRequestDto teamRequestDto) {
		Team team = new Team();
        team.setName(teamRequestDto.getName());
        team.setDescription(teamRequestDto.getDescription());
        team.setCompany(teamRequestDto.getCompany());
        // List<User> users = new ArrayList<>();
        team.setUsers(teamRequestDto.getUsers());


        return teamMapper.entityToDto(teamRepository.saveAndFlush(team));
	}

    @Override
    public TeamResponseDto findById(Long teamId) {
        Optional<Team> team = teamRepository.findTeamById(teamId);
        if (team.isEmpty()) {
            throw new NotFoundException("team not found.");
        }
        return teamMapper.entityToDto(team.get());
    }
}