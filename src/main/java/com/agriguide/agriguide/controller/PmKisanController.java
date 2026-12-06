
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
@RequestMapping("/api/pm-kisan")
public class PmKisanController {

    @PostMapping("/check")
    public Map<String, Object> checkEligibility(
            @RequestBody Map<String, Boolean> answers) {

        String[] requiredFields = {
                "hasCultivableLand",
                "institutionalLandholder",
                "excludedPublicOffice",
                "excludedGovernmentEmployee",
                "pensionAtLeast10000",
                "paidIncomeTax",
                "practicingProfessional"
        };

        List<String> missingFields = new ArrayList<>();

        for (String field : requiredFields) {
            if (!answers.containsKey(field) || answers.get(field) == null) {
                missingFields.add(field);
            }
        }

        Map<String, Object> response = new HashMap<>();

        response.put("agent", "PM-KISAN Eligibility Agent");

        if (!missingFields.isEmpty()) {
            response.put("status", "incomplete");
            response.put("missingFields", missingFields);
            response.put("message", "Please provide all required information.");
            return response;
        }

        List<String> reasons = new ArrayList<>();

        if (!answers.get("hasCultivableLand")) {
            reasons.add("Cultivable landholding condition is not met.");
        }

        if (answers.get("institutionalLandholder")) {
            reasons.add("Institutional landholders are excluded.");
        }

        if (answers.get("excludedPublicOffice")) {
            reasons.add("A family member belongs to an excluded public-office category.");
        }

        if (answers.get("excludedGovernmentEmployee")) {
            reasons.add("A family member belongs to an excluded government employee category.");
        }

        if (answers.get("pensionAtLeast10000")) {
            reasons.add("A family member receives a pension of Rs. 10,000 or more in an applicable excluded category.");
        }

        if (answers.get("paidIncomeTax")) {
            reasons.add("A family member paid income tax in the last assessment year.");
        }

        if (answers.get("practicingProfessional")) {
            reasons.add("A family member belongs to an excluded practicing professional category.");
        }

        response.put("status", "success");

        if (!reasons.isEmpty()) {
            response.put("preliminaryResult", "Potentially not eligible");
            response.put("reasons", reasons);
        } else {
            response.put("preliminaryResult", "No listed exclusion reported");
            response.put("message", "The applicant may meet the preliminary screening conditions. Official verification is still required.");
        }

        response.put("note", "This is preliminary guidance, not an official eligibility decision.");

        return response;
    }
}
