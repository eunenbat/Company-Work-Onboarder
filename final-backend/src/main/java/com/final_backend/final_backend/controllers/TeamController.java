package com.final_backend.final_backend.controllers;

import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.dtos.TeamRequestDto;
import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.Team;
import com.final_backend.final_backend.entities.User;
import com.final_backend.final_backend.mappers.TeamMapper;
import com.final_backend.final_backend.services.ProjectService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.final_backend.final_backend.repositories.CompanyRepository;
import com.final_backend.final_backend.repositories.UserRepository;
import com.final_backend.final_backend.repositories.TeamRepository;

import com.final_backend.final_backend.services.TeamService;

import lombok.RequiredArgsConstructor;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/teams")

public class TeamController {

    private final TeamService teamService;
    private final ProjectService projectService;

    @GetMapping("/team/{teamId}")
    public TeamResponseDto getTeamById(@PathVariable Long teamId) {
        return teamService.findById(teamId);
    }

    @GetMapping("/{teamId}/projects")
    public List<ProjectResponseDto> getProjectsByTeamId(@PathVariable Long teamId) {
        return projectService.getAllProjectsByTeamId(teamId);
    }

    @GetMapping("/{companyId}")
    public List<TeamResponseDto> getTeamsByCompanyId(@PathVariable Long companyId) {
        return teamService.getTeamsByCompanyId(companyId);
    }

    @PostMapping
    public TeamResponseDto createTeam(@RequestBody TeamRequestDto teamRequestDto) {
        return teamService.createTeam(teamRequestDto);
    }
}