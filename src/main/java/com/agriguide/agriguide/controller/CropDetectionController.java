
package com.agriguide.agriguide.controller;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.client.MultipartBodyBuilder;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/crop-detection")
public class CropDetectionController {

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, Object> uploadCropImage(
            @RequestParam("image") MultipartFile image) throws IOException {

        MultipartBodyBuilder bodyBuilder = new MultipartBodyBuilder();

        ByteArrayResource imageResource =
                new ByteArrayResource(image.getBytes()) {
                    @Override
                    public String getFilename() {
                        return image.getOriginalFilename();
                    }
                };

        MediaType imageType = image.getContentType() != null
                ? MediaType.parseMediaType(image.getContentType())
                : MediaType.APPLICATION_OCTET_STREAM;

        bodyBuilder.part("image", imageResource)
                .contentType(imageType);

        MultiValueMap<String, HttpEntity<?>> body =
                bodyBuilder.build();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        HttpEntity<MultiValueMap<String, HttpEntity<?>>> requestEntity =
                new HttpEntity<>(body, headers);

        Map<String, Object> pythonResponse =
                new RestTemplate().postForObject(
                        "http://127.0.0.1:8000/predict",
                        requestEntity,
                        Map.class
                );

        Map<String, Object> result =
                new LinkedHashMap<>(pythonResponse);

        result.put("fileName", image.getOriginalFilename());
        result.put("fileSizeBytes", image.getSize());

        return result;
    }
}
