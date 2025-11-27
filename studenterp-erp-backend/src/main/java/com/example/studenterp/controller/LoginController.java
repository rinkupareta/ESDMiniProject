package com.example.studenterp.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class LoginController {

    // React handles the UI. When backend root is visited, redirect to React.
    @GetMapping("/")
    public String home() {
        return "redirect:http://localhost:3000/login";
    }

    // After successful OAuth login
    @GetMapping("/login-success")
    public String loginSuccess() {
        return "redirect:http://localhost:3000/add-student";
    }

    // Access denied (React can also handle this page)
    @GetMapping("/access-denied")
    @ResponseBody
    public String denied() {
        return "Access Denied: You are not allowed to login.";
    }
}
