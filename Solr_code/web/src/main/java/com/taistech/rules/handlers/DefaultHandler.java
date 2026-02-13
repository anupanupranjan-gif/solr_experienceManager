package com.taistech.rules.handlers;

import java.util.HashMap;
import java.util.Map;

import com.taistech.isolr.response.model.BannerResponse;
import com.taistech.isolr.response.model.ResponseItem;
import com.taistech.rules.json.model.Banner;

public class DefaultHandler extends AbstractHandler {
	@Override
	public ResponseItem process(){
		Banner banner= this.getWidgetConfig().getBanner();
		BannerResponse bannerResponse = new BannerResponse();
		Map<String,String> bannerMap= new HashMap<String,String>();
		if(banner.getImageName()!=null) {
			if(!("".equals(banner.getImageName().getValue()))) 
				bannerMap.put("ImageName", banner.getImageName().getValue());
		}
		if(banner.getImageURL()!=null) {
			if(!("".equals(banner.getImageURL().getValue())))
				bannerMap.put("ImageURL", banner.getImageURL().getValue());
		}
		if(banner.getAltText()!=null) {
			if(!("".equals(banner.getAltText().getValue())))
				bannerMap.put("AltText", banner.getAltText().getValue());
		}
		bannerResponse.setBanner(bannerMap);
		System.out.println("Default handler"+bannerResponse);
		return bannerResponse;
	}
}
