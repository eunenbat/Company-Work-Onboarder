import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.services.ProjectService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/project")
public class ProjectController {

  private final ProjectService projectService;

  @PostMapping
  public ProjectResponseDto createProject(@RequestBody CreateProjectRequestDto createProjectRequestDto) {
    return projectService.createProject(createProjectRequestDto);
  }

  @PatchMapping("/@{project}")
  public ProjectResponseDto updateProject( @PathVariable String project, @RequestBody ProjectRequestDto projectRequestDto) {
    return projectService.updateProject(project, projectRequestDto);
  }
}