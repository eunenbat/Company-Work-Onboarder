import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.final_backend.final_backend.dtos.AnnouncementsResponseDto;
import com.final_backend.final_backend.services.AnnouncementsService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/announcements")
public class AnnouncementsController {

  private final AnnouncementsService announcementsService;
}