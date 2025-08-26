package com.final_backend.final_backend.services.impl;
import com.final_backend.final_backend.mappers.TeamMapper;
import com.final_backend.final_backend.repositories.TeamRepository;
import org.springframework.stereotype.Service;

import com.final_backend.final_backend.services.TeamService;

import lombok.RequiredArgsConstructor;
import java.util.List;
import com.final_backend.final_backend.dtos.TeamResponseDto;

@Service
@RequiredArgsConstructor
public class TeamServiceImpl implements TeamService {

    private final TeamRepository teamRepository;
    private final TeamMapper teamMapper;

    @Override
    public List<TeamResponseDto> getTeamsByCompanyId(Long companyId) {
        return teamRepository.findTeamsByCompanyId(companyId);
    }
}