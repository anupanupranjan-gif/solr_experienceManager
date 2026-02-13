package com.taistech.rules.json.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Banner {

	private FieldTypeValue imageName;
	
	private FieldTypeValue imageURL;
	
	private FieldTypeValue altText;



	public FieldTypeValue getImageName() {
		return imageName;
	}

	public void setImageName(FieldTypeValue imageName) {
		this.imageName = imageName;
	}

	public FieldTypeValue getImageURL() {
		return imageURL;
	}

	public void setImageURL(FieldTypeValue imageURL) {
		this.imageURL = imageURL;
	}

	public FieldTypeValue getAltText() {
		return altText;
	}

	public void setAltText(FieldTypeValue altText) {
		this.altText = altText;
	}
	
	
}
