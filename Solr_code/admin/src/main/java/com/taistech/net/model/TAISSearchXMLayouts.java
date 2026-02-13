package com.taistech.net.model;

import java.util.Calendar;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.OneToOne;
import javax.persistence.Table;

/**
 * The Class Roles.
 */
@Entity
@Table(name = "TAIS_SEARCH_XM_LAYOUT")
public class TAISSearchXMLayouts implements java.io.Serializable{
	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;


	public TAISSearchXMLayouts() {
		super();
	}

	public TAISSearchXMLayouts(int layoutId, String appname, int accountId, String layoutName,
			String createdBy, Calendar creationDate, TAISSearchXMLayoutMetadata metadataId) {
		super();
		this.layoutId = layoutId;
		this.appname = appname;
		this.accountId = accountId;
		this.layoutName = layoutName;
		this.createdBy = createdBy;
		this.creationDate = creationDate;
		this.metadataId = metadataId;
	}

	/** The  id. */
	@Id
	@GeneratedValue(strategy=GenerationType.AUTO)
	@Column(name="layout_id", length=100)
	private int layoutId;
	@Column(name="account_id", length=11)
	private int accountId;
	@Column(name="appname", length=20)
	private String appname;
	@Column(name="layout_name", length=20)
	private String layoutName;
	@Column(name="created_by", length=20)
	private String createdBy;
	@Column(name="creation_date", length=20)
	private Calendar creationDate;
	/** The MetaData type. */
	@OneToOne(fetch=FetchType.EAGER)
	@JoinColumn(name="metadata_id")
	private TAISSearchXMLayoutMetadata metadataId;
	

	public int getLayoutId() {
		return layoutId;
	}

	public void setLayoutId(int layoutId) {
		this.layoutId = layoutId;
	}

	public int getAccountId() {
		return accountId;
	}

	public void setAccountId(int accountId) {
		this.accountId = accountId;
	}

	public String getAppname() {
		return appname;
	}

	public void setAppname(String appname) {
		this.appname = appname;
	}

	public String getLayoutName() {
		return layoutName;
	}

	public void setLayoutName(String layoutName) {
		this.layoutName = layoutName;
	}

	public String getCreatedBy() {
		return createdBy;
	}

	public void setCreatedBy(String createdBy) {
		this.createdBy = createdBy;
	}

	public Calendar getCreationDate() {
		return creationDate;
	}

	public void setCreationDate(Calendar creationDate) {
		this.creationDate = creationDate;
	}


	public TAISSearchXMLayoutMetadata getMetadataId() {
		return metadataId;
	}

	public void setMetadataId(TAISSearchXMLayoutMetadata metadataId) {
		this.metadataId = metadataId;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	

}
