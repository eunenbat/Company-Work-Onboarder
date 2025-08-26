package com.final_backend.final_backend.repositories;

import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.entities.Project;
import com.final_backend.final_backend.entities.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

//    Get all projects, active or not
    List<Project> findAll();

//    Get all active projects
    List<Project> findByActiveTrue();

//    Get project by team
    Project findByTeam(Team team);

//    Get project by name
    Project findByName(String name);

    List<ProjectResponseDto> findAllProjectsByTeamId(Long teamId);

    Project findProjectById(Long projectId);
}
