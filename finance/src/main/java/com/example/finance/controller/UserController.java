package com.example.finance.controller;

import com.example.finance.dto.response.UserResponse;
import com.example.finance.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<UserResponse> me() {
        return ResponseEntity.ok(userService.me());
    }

    @PutMapping("/me")
    public ResponseEntity<UserResponse> updateProfile(@RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(userService.updateProfile(
                (String) body.get("firstName"),
                (String) body.get("lastName"),
                (String) body.get("currency"),
                body.get("monthlyIncomeTarget") != null
                        ? new BigDecimal(body.get("monthlyIncomeTarget").toString())
                        : null
        ));
    }

    @PutMapping("/me/email")
    public ResponseEntity<UserResponse> updateEmail(@RequestBody Map<String, String> body) {
        userService.updateEmail(body.get("email"));
        return ResponseEntity.ok(userService.me());
    }

    @PutMapping("/me/password")
    public ResponseEntity<Void> changePassword(@RequestBody Map<String, String> body) {
        userService.changePassword(body.get("currentPassword"), body.get("newPassword"));
        return ResponseEntity.noContent().build();
    }
}
