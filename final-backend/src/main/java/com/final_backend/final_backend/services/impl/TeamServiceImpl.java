package com.final_backend.final_backend.services.impl;
import org.springframework.stereotype.Service;

import com.final_backend.final_backend.services.TeamService;

import lombok.RequiredArgsConstructor;
import java.util.List;
import com.final_backend.final_backend.dtos.TeamResponseDto;

@Service
@RequiredArgsConstructor
public class TeamServiceImpl implements TeamService {
    @Override
    public List<TeamResponseDto> getTeamsByCompanyId(Long companyId) {
        // TODO Auto-generated method stub
		throw new UnsupportedOperationException("Unimplemented method 'getTeamsByCompanyId'");
    }
}