
package com.agriguide.agriguide.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/market-prices")
public class MarketPriceController {

    @PostMapping
    public Map<String, Object> getMarketPrices(
            @RequestBody Map<String, String> input) {

        String crop = input.get("crop");
        String market = input.get("market");

        Map<String, Object> response = new HashMap<>();

        response.put("agent", "Market Price Agent");

        if (crop == null || crop.isBlank()
                || market == null || market.isBlank()) {

            response.put("status", "incomplete");
            response.put("message", "Please provide crop and market.");
            return response;
        }

        int pricePerQuintal;

        if (crop.equalsIgnoreCase("Rice")) {
            pricePerQuintal = 2300;
        } else if (crop.equalsIgnoreCase("Wheat")) {
            pricePerQuintal = 2500;
        } else if (crop.equalsIgnoreCase("Maize")) {
            pricePerQuintal = 2100;
        } else {
            response.put("status", "not_found");
            response.put("message", "No sample price available for this crop.");
            return response;
        }

        response.put("status", "success");
        response.put("crop", crop);
        response.put("market", market);
        response.put("pricePerQuintal", pricePerQuintal);
        response.put("note", "This is sample data, not a live mandi price.");

        return response;
    }
}
