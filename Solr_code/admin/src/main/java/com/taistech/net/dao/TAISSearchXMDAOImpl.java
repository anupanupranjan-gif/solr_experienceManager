package com.taistech.net.dao;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.apache.commons.lang3.math.NumberUtils;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import com.taistech.isolr.vo.ResponseVO;
import com.taistech.net.model.TAISSearchXMLayoutMetadata;
import com.taistech.net.model.TAISSearchXMLayouts;
import com.taistech.net.model.TAISSearchXMRules;
import com.taistech.net.model.TAISSearchXMWidgets;


/**
 * The Class UserDAOImpl.
 */
/**
 * @author asit
 *
 */
@Repository
@Transactional
public class TAISSearchXMDAOImpl implements TAISSearchXMDAO {

	/** The Constant logger. */
	private static final Logger logger = LoggerFactory.getLogger(TAISSearchXMDAOImpl.class);

	/** The session factory. */
	@Autowired
	private SessionFactory sessionFactory;
	
	/**
	 * Gets the session factory.
	 *
	 * @return the session factory
	 */
	public SessionFactory getSessionFactory() {
		return sessionFactory;
	}

	/**
	 * Sets the session factory.
	 *
	 * @param sessionFactory
	 *            the new session factory
	 */
	public void setSessionFactory(SessionFactory sessionFactory) {
		this.sessionFactory = sessionFactory;
	}
	
	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#getRules()
	 */
	public List<TAISSearchXMRules> getRules(int accountId) {
		logger.debug("Entering getRules");
		Session session = sessionFactory.getCurrentSession();
		Criteria cr = session.createCriteria(TAISSearchXMRules.class).add(Restrictions.like("accountId", accountId) );
		String hql = "from TAISSearchXMRules where accountId=" + accountId;
		Query query = session.createQuery(hql);
		List<TAISSearchXMRules> solrXMRulesList =query.list();
		logger.debug("Exiting getRules");
		return solrXMRulesList;
	}
	
	
	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#getRule(int)
	 */
	public  List<TAISSearchXMRules> getRule(int ruleId,int accountId) {
		logger.debug("Entering getRule");
		Session session = sessionFactory.getCurrentSession();
		Criteria cr = session.createCriteria(TAISSearchXMRules.class).add(Restrictions.like("accountId", accountId) );
		String hql = "from TAISSearchXMRules where accountId=" + accountId + "and ruleId=" + ruleId;
		Query query = session.createQuery(hql);
		
		List<TAISSearchXMRules> solrXMRuleList =query.list();
		
	//	TAISSearchXMRules taisSearchXMRule = (TAISSearchXMRules)session.get(TAISSearchXMRules.class, ruleId);
		logger.debug("Exiting getRule");
		return solrXMRuleList;
	}

	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#getLayouts()
	 */
	
	public List<TAISSearchXMLayouts> getLayouts(int accountId,String appname) {
		logger.debug("Entering getLayouts");
		Session session = sessionFactory.getCurrentSession();
		Criteria cr = session.createCriteria(TAISSearchXMLayouts.class).add(Restrictions.like("accountId", accountId) );
		String hql = "from TAISSearchXMLayouts where accountId=" + accountId +"and appname= '"+appname+"'";
		Query query = session.createQuery(hql);
		List<TAISSearchXMLayouts> tAISSearchXMLayoutsList = query.list();
		logger.debug("Exiting getLayouts");
		return tAISSearchXMLayoutsList;
	}

	
	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#getWidgets()
	 */
	public List<TAISSearchXMWidgets> getWidgets(int accountId) {
		logger.debug("Entering getWidgets");
		Session session = sessionFactory.getCurrentSession();
		Criteria cr = session.createCriteria(TAISSearchXMWidgets.class).add(Restrictions.like("accountId", accountId) );
		String hql = "from TAISSearchXMWidgets where accountId=" + accountId;
		Query query = session.createQuery(hql);
		List<TAISSearchXMWidgets> tAISSearchXMWidgets = query.list();
		logger.debug("Exiting getWidgets");
		return tAISSearchXMWidgets;
	}
	
	
	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#saveOrUpdateRule(java.util.Map)
	 */
	public ResponseVO saveOrUpdateRule(Map<String,String> ruleMap){
		logger.debug("Entering saveOrUpdateRule");
		ResponseVO vo = new ResponseVO();
		String ruleIDStr=ruleMap.get("ruleId");
		int ruleId=0;
		if(ruleIDStr!=null || "".equals(ruleIDStr)){
			if(!StringUtils.isEmpty(ruleIDStr)){
				if(NumberUtils.isNumber(ruleIDStr)){
					ruleId=NumberUtils.toInt(ruleIDStr);
				}
			}
		}
		String accntId= ruleMap.get("accountId");
		String folderId= ruleMap.get("folderId");
		String rule= ruleMap.get("rule");
		String createdBy=ruleMap.get("createdBy");
		String creationDate=ruleMap.get("creationDate");
		String ruleTrigger=ruleMap.get("ruleTrigger");
		String ruleState=ruleMap.get("ruleState");
		String ruleStartTime=ruleMap.get("ruleStartTime");
		String ruleEndTime=ruleMap.get("ruleEndTime");
		String rulePriority=ruleMap.get("rulePriority");
		System.out.println("rule state------------------"+ruleState);
		Session session = getSessionFactory().getCurrentSession();
		TAISSearchXMRules taisSearchXMRule = (TAISSearchXMRules)session.get(TAISSearchXMRules.class, new Integer(ruleId));
		if(taisSearchXMRule==null){
			taisSearchXMRule=new TAISSearchXMRules();
		}
		if(accntId!=null || "".equals(accntId)){
			int accountId=0;
			if(!StringUtils.isEmpty(accntId)){
				if(NumberUtils.isNumber(accntId)){
					accountId=NumberUtils.toInt(accntId);
					taisSearchXMRule.setAccountId(accountId);
				}
			}
		}
		if(folderId!=null || "".equals(folderId)){
			taisSearchXMRule.setFolderId(folderId);
		}		
		if(rule!=null || "".equals(rule)){
			taisSearchXMRule.setRule(rule);
		}		
		if(createdBy!=null || "".equals("createdBy")){
			taisSearchXMRule.setCreatedBy(createdBy);
		}
		if(ruleTrigger!=null || "".equals("ruleTrigger")){
			taisSearchXMRule.setRuleTrigger(ruleTrigger);
		}
		if(rulePriority!=null || "".equals("rulePriority")){
			taisSearchXMRule.setRulePriority(rulePriority);
		}
		if(ruleState!=null || "".equals("ruleState")){
			if("true".equalsIgnoreCase(ruleState)) {
				taisSearchXMRule.setRuleState(true);
			}else {
				taisSearchXMRule.setRuleState(false);
			}
			
		}
		if(creationDate!=null || "".equals("creationDate")){
			taisSearchXMRule.setCreationDate(creationDate);
		}
		if(ruleStartTime!=null || "".equals("ruleStartTime")){
			taisSearchXMRule.setRuleStartTime(ruleStartTime);
		}
		if(ruleEndTime!=null || "".equals("ruleEndTime")){
			taisSearchXMRule.setRuleEndTime(ruleEndTime);
		}
		session.saveOrUpdate(taisSearchXMRule);
		vo.setSuccess(true);
		vo.addData("Rule", "Rule added or updated");
		logger.debug("Exiting saveOrUpdateRule");
		return vo;
	}	

	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#saveOrUpdateWidgets(java.util.Map)
	 */
	public ResponseVO saveOrUpdateWidgets(Map<String,String> widgetMap) {
		logger.debug("Entering saveOrUpdateWidgets");
		ResponseVO vo = new ResponseVO();
		String widgetIdStr=widgetMap.get("widgetId");
		int widgetId = 0;
		if(widgetIdStr!=null || "".equals(widgetIdStr)){
			if(!StringUtils.isEmpty(widgetIdStr)){
				if(NumberUtils.isNumber(widgetIdStr)){
					widgetId=NumberUtils.toInt(widgetIdStr);
				}
			}
		}		
		String accntId= widgetMap.get("accountId");
		String widgetType= widgetMap.get("widgetType");
		String description= widgetMap.get("description");	
		String content= widgetMap.get("content");
		String createdBy=widgetMap.get("createdBy");
		String creationDate=widgetMap.get("creationDate");
		Session session = getSessionFactory().getCurrentSession();
		TAISSearchXMWidgets widget = (TAISSearchXMWidgets)session.get(TAISSearchXMWidgets.class, new Integer(widgetId));
		if(widget==null){
			widget=new TAISSearchXMWidgets();
		}
		if(accntId!=null || "".equals(accntId)){
			int accountId=0;
			if(!StringUtils.isEmpty(accntId)){
				if(NumberUtils.isNumber(accntId)){
					accountId=NumberUtils.toInt(accntId);
					widget.setAccountId(accountId);
				}
			}
		}
		if(widgetType!=null || "".equals(widgetType)){
			widget.setWidgetType(widgetType);	
		}
		if(description!=null || "".equals(description)){
			widget.setDescription(description);
		}
		if(content!=null || "".equals(content)){
			widget.setContent(content);
		}
		if(createdBy!=null || "".equals("createdBy")){
			widget.setCreatedBy(createdBy);
		}
		if(creationDate!=null || "".equals("creationDate")){
			Calendar creationDateSql = Calendar.getInstance();			
			SimpleDateFormat sdf = new SimpleDateFormat("EEE MMM dd HH:mm:ss z yyyy", Locale.US);
			try {
				// creationDate : Mon Mar 14 16:02:37 GMT 2011
				creationDateSql.setTime(sdf.parse(creationDate));
			} catch (ParseException e) {
				e.printStackTrace();
			}
			widget.setCreationDate(creationDateSql);
		}
		session.saveOrUpdate(widget);
		vo.setSuccess(true);
		vo.addData("Widget", "Widget added or updated");
		logger.debug("Exiting saveOrUpdateWidgets");
		return vo;
	}

	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#saveOrUpdateLayout(java.util.Map)
	 */
	public ResponseVO saveOrUpdateLayout(Map<String,String> layoutMap) {
		logger.debug("Entering saveOrUpdateLayout");
		ResponseVO vo = new ResponseVO();
		String layoutIdStr=layoutMap.get("layoutId");
		int layoutId=0;
		if(layoutIdStr!=null || "".equals(layoutIdStr)){
			if(!StringUtils.isEmpty(layoutIdStr)){
				if(NumberUtils.isNumber(layoutIdStr)){
					layoutId=NumberUtils.toInt(layoutIdStr);
				}
			}
		}	
		String appname=layoutMap.get("appname");
		String accntId=layoutMap.get("accountId");
		String layoutName=layoutMap.get("layoutName");
		String createdBy=layoutMap.get("createdBy");
		String creationDate=layoutMap.get("creationDate");
		String metadata=layoutMap.get("metadata");
		String metadataId;
		Session session = getSessionFactory().getCurrentSession();
		TAISSearchXMLayouts layout = (TAISSearchXMLayouts)session.get(TAISSearchXMLayouts.class, new Integer(layoutId));
		if(layout==null){
			layout=new TAISSearchXMLayouts();
		}
		if(appname!=null || "".equals("appname")){
			layout.setAppname(appname);
		}
		if(accntId!=null || "".equals(accntId)){
			int accountId=0;
			if(!StringUtils.isEmpty(accntId)){
				if(NumberUtils.isNumber(accntId)){
					accountId=NumberUtils.toInt(accntId);
					layout.setAccountId(accountId);
				}
			}
		}
		if(layoutName!=null || "".equals("layoutName")){
			layout.setLayoutName(layoutName);
		}
		if(createdBy!=null || "".equals("createdBy")){
			layout.setCreatedBy(createdBy);
		}
		if(creationDate!=null || "".equals("creationDate")){
			Calendar creationDateSql = Calendar.getInstance();			
			SimpleDateFormat sdf = new SimpleDateFormat("EEE MMM dd HH:mm:ss z yyyy", Locale.US);
			try {
				// creationDate : Mon Mar 14 16:02:37 GMT 2011
				creationDateSql.setTime(sdf.parse(creationDate));
			} catch (ParseException e) {
				e.printStackTrace();
			}
			layout.setCreationDate(creationDateSql);
		}
		if(metadata!=null){
			Map<String, String> metadataMap = new LinkedHashMap<String, String>();
			for(String keyValue : metadata.split(" *, *")) {
			   String[] pairs = keyValue.split(" *= *", 2);
			   metadataMap.put(pairs[0], pairs.length == 1 ? "" : pairs[1]);
			}
			metadataId=metadataMap.get("metadataId");
			//layout.setMetadataId(metadataId);
			saveOrUpdateMetaData(metadataMap);
		}
		session.saveOrUpdate(layout);
		vo.setSuccess(true);
		vo.addData("Layout", "Layout added or updated");
		logger.debug("Exiting saveOrUpdateLayout");
		return vo;
	}

	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#saveOrUpdateMetaData(java.util.Map)
	 */
	public ResponseVO saveOrUpdateMetaData(Map<String,String> metaDataMap) {
		logger.debug("Entering saveOrUpdateMetaData");
		ResponseVO vo = new ResponseVO();
		int metadataId=Integer.parseInt(metaDataMap.get("metadataId"));
		String metadataKey=metaDataMap.get("metadataKey");
		String metadataValue=metaDataMap.get("metadataValue");
		Session session = getSessionFactory().getCurrentSession();
		TAISSearchXMLayoutMetadata metadata = (TAISSearchXMLayoutMetadata)session.get(TAISSearchXMLayoutMetadata.class, new Integer(metadataId));
		if(metadata==null){
			metadata=new TAISSearchXMLayoutMetadata();
		}
		if(metadataKey!=null || "".equals("metadataKey")){
			metadata.setMetadataKey(metadataKey);
		}
		if(metadataValue!=null || "".equals("metadataValue")){
			metadata.setMetadataValue(metadataValue);
		}
		session.saveOrUpdate(metadata);
		vo.setSuccess(true);
		vo.addData("Metadata", "Metadata added or updated");
		logger.debug("Exiting saveOrUpdateMetaData");
		return vo;
	}
	
	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#deleteRule(java.util.Map)
	 */
	public boolean deleteRule(Map<String,String> ruleMap){
		logger.debug("Entering saveOrUpdateRule");
		String ruleIDStr=ruleMap.get("ruleId");
		int ruleId=0;
		if(ruleIDStr!=null || "".equals(ruleIDStr)){
			if(!StringUtils.isEmpty(ruleIDStr)){
				if(NumberUtils.isNumber(ruleIDStr)){
					ruleId=NumberUtils.toInt(ruleIDStr);
				}
			}
		}
		Session session = getSessionFactory().getCurrentSession();
		try {
			TAISSearchXMRules deleteRule=new TAISSearchXMRules();
			deleteRule.setRuleId(ruleId);		
			session.delete(deleteRule);
			session.flush();
			return true;
		} catch (Exception e) {
			e.printStackTrace();
		}
		return false;
	}
	
	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#deleteWidget(java.util.Map)
	 */
	public boolean deleteWidget(Map<String,String> widgetMap){
		logger.debug("Entering deleteWidget");
		String widgetIdStr=widgetMap.get("widgetId");
		int widgetId = 0;
		if(widgetIdStr!=null || "".equals(widgetIdStr)){
			if(!StringUtils.isEmpty(widgetIdStr)){
				if(NumberUtils.isNumber(widgetIdStr)){
					widgetId=NumberUtils.toInt(widgetIdStr);
				}
			}
		}		
		Session session = getSessionFactory().getCurrentSession();
		try {
			TAISSearchXMWidgets deleteWidget=new TAISSearchXMWidgets();
			deleteWidget.setWidgetId(widgetId);		
			session.delete(deleteWidget);
			session.flush();
			return true;
		} catch (Exception e) {
			e.printStackTrace();
		}
		return false;
	}
	
	/* (non-Javadoc)
	 * @see com.taistech.net.dao.TAISSearchXMDAO#deleteLayout(java.util.Map)
	 */
	public boolean deleteLayout(Map<String,String> layoutMap){
		logger.debug("Entering deleteLayout");
		String layoutIdStr=layoutMap.get("layoutId");
		int layoutId=0;
		if(layoutIdStr!=null || "".equals(layoutIdStr)){
			if(!StringUtils.isEmpty(layoutIdStr)){
				if(NumberUtils.isNumber(layoutIdStr)){
					layoutId=NumberUtils.toInt(layoutIdStr);
				}
			}
		}	
		Session session = getSessionFactory().getCurrentSession();
		try {
			TAISSearchXMLayouts deleteLayout=new TAISSearchXMLayouts();
			deleteLayout.setLayoutId(layoutId);		
			session.delete(deleteLayout);
			session.flush();
			return true;
		} catch (Exception e) {
			e.printStackTrace();
		}
		return false;
	}
}
