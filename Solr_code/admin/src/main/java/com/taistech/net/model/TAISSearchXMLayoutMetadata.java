package com.taistech.net.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

/**
 * The Class Roles.
 */
@Entity
@Table(name = "TAIS_SEARCH_XM_LAYOUT_METADATA")
public class TAISSearchXMLayoutMetadata {
	
	
	public TAISSearchXMLayoutMetadata() {
		super();
	}
	public TAISSearchXMLayoutMetadata(int metadataId, String metadataKey, String metadataValue) {
		super();
		this.metadataId = metadataId;
		this.metadataKey = metadataKey;
		this.metadataValue = metadataValue;
	}
	/** The role id. */
	@Id
	@GeneratedValue(strategy=GenerationType.AUTO)
	@Column(name="metadata_id", length=100)
	private int metadataId;
	@Column(name="metadata_key", length=20)
	private String metadataKey;	
	@Column(name="metadata_value", length=20)
	private String metadataValue;
	public int getMetadataId() {
		return metadataId;
	}
	public void setMetadataId(int metadataId) {
		this.metadataId = metadataId;
	}
	public String getMetadataKey() {
		return metadataKey;
	}
	public void setMetadataKey(String metadataKey) {
		this.metadataKey = metadataKey;
	}
	public String getMetadataValue() {
		return metadataValue;
	}
	public void setMetadataValue(String metadataValue) {
		this.metadataValue = metadataValue;
	}
}
