package com.example.finance.controller;

import com.example.finance.dto.request.ContributionRequest;
import com.example.finance.dto.response.EmergencyFundResponse;
import com.example.finance.service.EmergencyFundService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/emergency-fund")
@RequiredArgsConstructor
public class EmergencyFundController {

    private final EmergencyFundService emergencyFundService;

    @GetMapping
    public ResponseEntity<EmergencyFundResponse> overview() {
        return ResponseEntity.ok(emergencyFundService.overview());
    }

    @PostMapping("/contributions")
    public ResponseEntity<EmergencyFundResponse> contribute(@Valid @RequestBody ContributionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(emergencyFundService.contribute(request));
    }

    @DeleteMapping("/contributions/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        emergencyFundService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
