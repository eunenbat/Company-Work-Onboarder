import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.final_backend.final_backend.dtos.AnnouncementResponseDto;
import com.final_backend.final_backend.services.AnnouncementService;

import lombok.RequiredArgsConstructor;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/announcements")
public class AnnouncementController {

  private final AnnouncementService announcementService;

  @GetMapping("{companyId}")
	public List<AnnouncementResponseDto> getAnnouncementsByCompany(@PathVariable Long companyId) {
		return announcementService.getAnnouncementsByCompany(companyId);
	}
}