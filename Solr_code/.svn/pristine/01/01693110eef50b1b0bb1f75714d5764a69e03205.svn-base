package com.taistech.net.dao;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Repository;

import com.taistech.isolr.vo.ResponseVO;
import com.taistech.net.model.TAISSearchXMLayouts;
import com.taistech.net.model.TAISSearchXMRules;
import com.taistech.net.model.TAISSearchXMWidgets;

@Repository
public interface TAISSearchXMDAO  {
	public List<TAISSearchXMLayouts> getLayouts(int accountId,String appname);
	public List<TAISSearchXMRules> getRules(int accountId);
	public List<TAISSearchXMRules> getRule(int ruleId,int accountId);
	public List<TAISSearchXMWidgets> getWidgets(int accountId);
	public ResponseVO saveOrUpdateRule(Map<String,String> ruleMap);
	public ResponseVO saveOrUpdateWidgets(Map<String,String> widgetMap) ;
	public ResponseVO saveOrUpdateLayout(Map<String,String> layoutMap) ;
	public ResponseVO saveOrUpdateMetaData(Map<String,String> metaDataMap);
	public boolean deleteRule(Map<String,String> ruleMap);
	public boolean deleteWidget(Map<String,String> widgetMap);
	public boolean deleteLayout(Map<String,String> layoutMap);
}
