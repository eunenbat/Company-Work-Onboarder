package com.final_backend.final_backend.services;

import java.util.List;

import com.final_backend.final_backend.dtos.TeamRequestDto;
import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Team;

/*
* teams/
* POST - create new Team
*
* teams/{companyId} - GET all Teams associated with Company
* */

public interface TeamService {
    List<TeamResponseDto> getTeamsByCompanyId(Long companyId);

    TeamResponseDto createTeam(TeamRequestDto teamRequestDto);

    TeamResponseDto findById(Long teamId);
}
