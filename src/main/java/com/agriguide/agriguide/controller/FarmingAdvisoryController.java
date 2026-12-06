
package com.agriguide.agriguide.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/farming-advisory")
public class FarmingAdvisoryController {

    @PostMapping
    public Map<String, Object> getAdvisory(
            @RequestBody Map<String, String> input) {

        String crop = input.get("crop");
        String problem = input.get("problem");
        String soilCondition = input.get("soilCondition");

        Map<String, Object> response = new HashMap<>();

        response.put("agent", "Farming Advisory Agent");

        if (crop == null || crop.isBlank()
                || problem == null || problem.isBlank()
                || soilCondition == null || soilCondition.isBlank()) {

            response.put("status", "incomplete");
            response.put("message",
                    "Please provide crop, problem and soilCondition.");
            return response;
        }

        List<String> advice = new ArrayList<>();

        String normalizedProblem = problem.toLowerCase();
        String normalizedSoil = soilCondition.toLowerCase();

        advice.add("Monitor the " + crop
                + " crop regularly for changes in growth and condition.");

        if (normalizedProblem.contains("yellow")) {
            advice.add("Yellowing can have multiple causes. Check soil moisture, nutrient conditions and possible disease symptoms before taking action.");
        } else if (normalizedProblem.contains("pest")) {
            advice.add("Inspect affected plants and identify the pest before choosing any control method.");
        } else if (normalizedProblem.contains("disease")) {
            advice.add("Observe the affected plant parts and seek local agricultural expert guidance for diagnosis.");
        } else if (normalizedProblem.contains("water")) {
            advice.add("Check soil moisture and crop growth stage before deciding irrigation frequency.");
        } else {
            advice.add("Observe the reported crop condition and consult a local agricultural expert if the problem continues.");
        }

        if (normalizedSoil.contains("dry")) {
            advice.add("Check soil moisture regularly and assess irrigation needs.");
        } else if (normalizedSoil.contains("wet")) {
            advice.add("Monitor drainage and avoid unnecessary irrigation.");
        } else {
            advice.add("Continue monitoring soil moisture and field conditions.");
        }

        response.put("status", "success");
        response.put("crop", crop);
        response.put("problem", problem);
        response.put("soilCondition", soilCondition);
        response.put("advice", advice);
        response.put("note",
                "General advisory only. This is not a crop-specific diagnosis.");

        return response;
    }
}
