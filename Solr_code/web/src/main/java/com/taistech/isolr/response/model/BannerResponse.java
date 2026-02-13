package com.taistech.isolr.response.model;

import java.util.Map;

public class BannerResponse extends ResponseItem {
	
	private Map banner;

	public Map getBanner() {
		return (Map) get("banner");
	}

	public void setBanner(Map banner) {
		put("banner", banner);
	}
}
