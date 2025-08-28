package com.final_backend.final_backend.services.impl;
import com.final_backend.final_backend.exceptions.NotFoundException;
import com.final_backend.final_backend.mappers.TeamMapper;
import com.final_backend.final_backend.mappers.UserMapper;
import com.final_backend.final_backend.repositories.CompanyRepository;
import com.final_backend.final_backend.repositories.TeamRepository;
import com.final_backend.final_backend.repositories.UserRepository;

import org.springframework.stereotype.Service;

import com.final_backend.final_backend.services.TeamService;

import lombok.RequiredArgsConstructor;
import java.util.List;

import com.final_backend.final_backend.dtos.TeamRequestDto;
import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.Team;
import java.util.ArrayList;
import java.util.Optional;

import com.final_backend.final_backend.entities.User;

@Service
@RequiredArgsConstructor
public class TeamServiceImpl implements TeamService {

    private final TeamRepository teamRepository;
    private final TeamMapper teamMapper;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Override
    public List<TeamResponseDto> getTeamsByCompanyId(Long companyId) {
        return teamMapper.entitiesToDtos(teamRepository.findTeamsByCompanyId(companyId));
    }

	@Override
	public TeamResponseDto createTeam(TeamRequestDto teamRequestDto) {
        Company company = companyRepository.findById(teamRequestDto.getCompanyId())
            .orElseThrow(() -> new RuntimeException("Company not found"));
		Team team = new Team();
        team.setName(teamRequestDto.getName());
        team.setDescription(teamRequestDto.getDescription());
        team.setCompany(company);
        List<User> users = new ArrayList<>();
        if (teamRequestDto.getUserIdList() != null && !teamRequestDto.getUserIdList().isEmpty()) {
            users = userRepository.findAllById(teamRequestDto.getUserIdList());
            for (User user : users) {
                user.getTeams().add(team);
            }
        }
        team.setUsers(users);
        return teamMapper.entityToDto(teamRepository.saveAndFlush(team));
//        Team savedTeam = teamRepository.saveAndFlush(team);
//        TeamResponseDto teamDto = teamMapper.entityToDto(savedTeam);
//        teamDto.setUsers(userMapper.entitiesToDtos(savedTeam.getUsers()));
//
//        return teamDto;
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