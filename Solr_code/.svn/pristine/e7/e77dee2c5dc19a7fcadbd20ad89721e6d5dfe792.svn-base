package com.taistech.isolr.admin.controller.v1;

import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpSession;

import org.apache.commons.lang3.math.NumberUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import com.taistech.isolr.vo.ResponseVO;
import com.taistech.net.dao.TAISSearchXMDAO;
import com.taistech.net.dao.TAISSearchXMDAOImpl;
import com.taistech.net.model.TAISSearchXMLayouts;
import com.taistech.net.model.TAISSearchXMRules;
import com.taistech.net.model.TAISSearchXMWidgets;

@RestController
@RequestMapping("/controller/v1")
@Component
public class TAISSearchWBController {
	
	private static final Logger logger = LoggerFactory
			.getLogger(TAISSearchWBController.class);
	
	/** The TAISSearchXM dao. */
	@Autowired
	private TAISSearchXMDAO taisSearchXMDAO;

	/**
	 * @return
	 */
	public TAISSearchXMDAO getTaisSearchXMDAO() {
		return taisSearchXMDAO;
	}

	/**
	 * @param taisSearchXMDAO
	 */
	public void setTaisSearchXMDAO(TAISSearchXMDAOImpl taisSearchXMDAO) {
		this.taisSearchXMDAO = taisSearchXMDAO;
	}

	/**
	 * @param request
	 * @param httpResponse
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/getLayouts", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO getLayouts(@RequestBody Map<String,String> layoutMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		int accountId=0;
		if(!StringUtils.isEmpty(layoutMap.get("accountId"))){
			if(NumberUtils.isNumber(layoutMap.get("accountId"))){
				accountId=NumberUtils.toInt(layoutMap.get("accountId"));
			}
		}
		String appname=layoutMap.get("appname");
		List<TAISSearchXMLayouts> layouts = ((TAISSearchXMDAOImpl) getTaisSearchXMDAO()).getLayouts(accountId,appname);
		if(layouts != null && !layouts.isEmpty()) {
			response.addData("Layouts", layouts);
			response.setSuccess(true);
		} else {
			response.addError("nodata", "There are no Layouts available.");
		}
		return response;
	}
	
	/**
	 * @param request
	 * @param httpResponse
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/getWidgets", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO getWidgets(@RequestBody Map<String,String> widgetMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		int accountId=0;
		if(!StringUtils.isEmpty(widgetMap.get("accountId"))){
			if(NumberUtils.isNumber(widgetMap.get("accountId"))){
				accountId=NumberUtils.toInt(widgetMap.get("accountId"));
			}
		}
		List<TAISSearchXMWidgets> widgets = ((TAISSearchXMDAOImpl) getTaisSearchXMDAO()).getWidgets(accountId);
		if(widgets != null && !widgets.isEmpty()) {
			response.addData("Widgets", widgets);
			response.setSuccess(true);
		} else {
			response.addError("nodata", "There are no widgets available.");
		}
		return response;
	}
	
	/**
	 * @param request
	 * @param httpResponse
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/getAllRules", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO getAllRules(@RequestBody Map<String,String> ruleMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		int accountId=0;
		if(!StringUtils.isEmpty(ruleMap.get("accountId"))){
			if(NumberUtils.isNumber(ruleMap.get("accountId"))){
				accountId=NumberUtils.toInt(ruleMap.get("accountId"));
			}
		}
		List<TAISSearchXMRules> rules = ((TAISSearchXMDAOImpl) getTaisSearchXMDAO()).getRules(accountId);
		if(rules != null && !rules.isEmpty()) {
			response.addData("rules", rules);
			response.setSuccess(true);
		} else {
			response.addError("nodata", "There are no rules available.");
		}
		return response;
	}
	
	/**
	 * @param request
	 * @param httpResponse
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/getRule", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO getRule(@RequestBody Map<String,String> ruleMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		String ruleId=ruleMap.get("ruleId");
		int id=0;
		if(!StringUtils.isEmpty(ruleId)){
			if(NumberUtils.isNumber(ruleId)){
				id=NumberUtils.toInt(ruleId);
			}
		}
		int accountId=0;
		if(!StringUtils.isEmpty(ruleMap.get("accountId"))){
			if(NumberUtils.isNumber(ruleMap.get("accountId"))){
				accountId=NumberUtils.toInt(ruleMap.get("accountId"));
			}
		}
		 List<TAISSearchXMRules> rule = ((TAISSearchXMDAOImpl) getTaisSearchXMDAO()).getRule(id,accountId);
		if(rule != null) {
			response.addData("rule", rule);
			response.setSuccess(true);
		} else {
			response.addError("nodata", "There is no rule available.");
		}
		return response;
	}
	
	/**
	 * @param ruleMap
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/saveOrupdateRule", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO saveOrupdateRule(@RequestBody Map<String,String> ruleMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		System.out.println("rule Map------------------"+ruleMap);
		response =((TAISSearchXMDAOImpl) taisSearchXMDAO).saveOrUpdateRule(ruleMap);		
		logger.debug("Exiting TAISSearchWBController.updateRules(): " + response);
		return response;
	}
	
	/**
	 * @param widgetMap
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/saveOrupdateWidget", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO saveOrUpdateWidget(@RequestBody Map<String,String> widgetMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		response =((TAISSearchXMDAOImpl) taisSearchXMDAO).saveOrUpdateWidgets(widgetMap);		
		logger.debug("Exiting TAISSearchWBController.updateWidget(): " + response);
		return response;
	}
	
	/**
	 * @param layoutMap
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/saveOrupdateLayout", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO saveOrUpdateLayout(@RequestBody Map<String,String> layoutMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		response =((TAISSearchXMDAOImpl) taisSearchXMDAO).saveOrUpdateLayout(layoutMap);		
		logger.debug("Exiting TAISSearchWBController.updateLayout(): " + response);
		return response;
	}
	
	/**
	 * @param ruleMap
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/deleteRule", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO deleteRule(@RequestBody Map<String,String> ruleMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		if(((TAISSearchXMDAOImpl) taisSearchXMDAO).deleteRule(ruleMap)){
			response.setSuccess(true);
		}
		else {
			response.addError("error", "Error in Deleting Rule.");
		}		
		logger.debug("Exiting TAISSearchWBController.deletRule(): " + response);
		return response;
	}
	
	/**
	 * @param ruleMap
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/deleteLayout", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO deleteLayout(@RequestBody Map<String,String> layoutMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		if(((TAISSearchXMDAOImpl) taisSearchXMDAO).deleteLayout(layoutMap)){
			response.setSuccess(true);
		}
		else {
			response.addError("error", "Error in Deleting layout.");
		}		
		logger.debug("Exiting TAISSearchWBController.deleteLayout(): " + response);
		return response;
	}
	
	/**
	 * @param ruleMap
	 * @param session
	 * @return
	 */
	@Transactional
	@RequestMapping(value = "/deleteWidget", method = RequestMethod.POST, produces = { "application/json" })
	public @ResponseBody ResponseVO deleteWidget(@RequestBody Map<String,String> widgetMap, HttpSession session) {
		ResponseVO response = new ResponseVO();
		if(((TAISSearchXMDAOImpl) taisSearchXMDAO).deleteWidget(widgetMap)){
			response.setSuccess(true);
		}
		else {
			response.addError("error", "Error in Deleting widget.");
		}		
		logger.debug("Exiting TAISSearchWBController.deleteWidget(): " + response);
		return response;
	}
}
