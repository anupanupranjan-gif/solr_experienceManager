package com.taistech.net.model;

import java.util.Calendar;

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
@Table(name = "TAIS_SEARCH_XM_WIDGET")
public class TAISSearchXMWidgets {
	
	
	public TAISSearchXMWidgets() {
		super();
	}
	public TAISSearchXMWidgets(int id, int widgetId, String widgetType, String description, String content) {
		super();
		this.widgetId = widgetId;
		this.widgetId = widgetId;
		this.widgetType = widgetType;
		this.description = description;
		this.content = content;
		this.createdBy = createdBy;
		this.creationDate = creationDate;
	}
	@Id
	@GeneratedValue(strategy=GenerationType.AUTO)
	@Column(name="widget_id", length=100)
	private int widgetId;
	@Column(name="account_id", length=11)
	private int accountId;
	@Column(name="widget_type", length=20)
	private String widgetType;
	@Column(name="description", length=20)
	private String description;
	@Column(name="content", length=20)
	private String content;
	@Column(name="created_by", length=20)
	private String createdBy;
	@Column(name="creation_date", length=20)
	private Calendar creationDate;

	public int getWidgetId() {
		return widgetId;
	}
	public void setWidgetId(int widgetId) {
		this.widgetId = widgetId;
	}
	public int getAccountId() {
		return accountId;
	}
	public void setAccountId(int accountId) {
		this.accountId = accountId;
	}
	public String getWidgetType() {
		return widgetType;
	}
	public void setWidgetType(String widgetType) {
		this.widgetType = widgetType;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public String getContent() {
		return content;
	}
	public void setContent(String content) {
		this.content = content;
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

}
