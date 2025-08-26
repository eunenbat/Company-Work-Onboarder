package com.final_backend.final_backend.repositories;

import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TeamRepository extends JpaRepository<Team, Long> {

//    Find all teams
    List<Team> findAll();

//    Find Team by name
    Team findByName(String name);
//    Find Team by Company
    List<Team> findByCompany(Company company);
//
    List<TeamResponseDto> findTeamsByCompanyId(Long companyId);
}
