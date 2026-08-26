package com.example.finance.controller;

import com.example.finance.dto.response.DashboardResponse;
import com.example.finance.dto.response.ReportResponse;
import com.example.finance.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/reports")
    public ResponseEntity<ReportResponse> generateReport(
            @RequestParam(name = "months", defaultValue = "12") int months) {
        return ResponseEntity.ok(reportService.generateReport(months));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> dashboard() {
        return ResponseEntity.ok(reportService.dashboard());
    }
}
