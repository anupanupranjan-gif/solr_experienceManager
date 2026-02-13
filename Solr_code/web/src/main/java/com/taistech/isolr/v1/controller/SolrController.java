package com.taistech.isolr.v1.controller;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.apache.solr.client.solrj.SolrQuery;
import org.apache.solr.client.solrj.response.QueryResponse;
import org.hibernate.SessionFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fasterxml.jackson.annotation.JsonInclude.Include;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectWriter;
import com.taistech.isolr.request.model.RequestInput;
import com.taistech.isolr.response.model.ResponseItem;
import com.taistech.isolr.solr.config.SolrConfig;
import com.taistech.isolr.solr.constants.QueryConstants;
import com.taistech.isolr.solr.query.AppSolrQuery;
import com.taistech.isolr.v1.assembler.SolrHandlerFactory;
import com.taistech.isolr.v1.manager.RequestManager;
import com.taistech.net.dao.RulesDAO;
import com.taistech.net.dao.RulesDAOImpl;
import com.taistech.net.model.TAISSearchXMRules;
import com.taistech.rules.handlers.AbstractHandler;
import com.taistech.rules.handlers.config.ResultsListConfig;
import com.taistech.rules.json.model.RootObject;
import com.taistech.rules.json.model.Widget;



/**
 * @author TAISTech
 * 
 */
@RestController
@RequestMapping("/solr/v1")
public class SolrController {

	private static final Logger logger = LoggerFactory.getLogger(SolrController.class);
	
	/** The user dao. */
	@Autowired
	private RulesDAO rulesDao;

	@Autowired
	private SessionFactory sessionFactory;
	
	@Autowired
	private SolrHandlerFactory handlerFactory;
	
	@Autowired
	private AppSolrQuery solrGlobalParameter;
	
	private List<TAISSearchXMRules> listOfRules;
	/**
	 * Gets the user dao.
	 *
	 * @return the user dao
	 */
	public RulesDAO getRulesDao() {
		return rulesDao;
	}

	/**
	 * Sets the user dao.
	 *
	 * @param userDao the new user dao
	 */
	public void setRulesDao(RulesDAOImpl rulesDao) {
		this.rulesDao = rulesDao;
	}

	public AppSolrQuery getSolrGlobalParameter() {
		return solrGlobalParameter;
	}

	public void setSolrGlobalParameter(AppSolrQuery solrGlobalParameter) {
		this.solrGlobalParameter = solrGlobalParameter;
	}

	@RequestMapping("/results")
	public String assembleRequest(@RequestBody Map<String, String> data, final HttpServletRequest request,
			final HttpServletResponse response, final HttpSession session) throws JsonProcessingException {
			
			RequestManager manager = new RequestManager();
			
			StringBuffer triggerInput = new StringBuffer();
			manager.setInputMap(data);
			for(String key : data.keySet()){
				if(key.equals(QueryConstants.FACET_QUERY_PARAM)){
					if(triggerInput.length()!=0){
						triggerInput.append(",");
					}
					triggerInput.append(data.get(key));
				}
			}
			TAISSearchXMRules selectedRule = getRule(manager.getRequestInput());			
			if(selectedRule==null){
				return "No Rules Defined for given facets";
			}
			manager.setJasonObject(convertToObject(selectedRule));
			
			ResponseItem item = parseRule(manager);
			ObjectMapper ow = new ObjectMapper();
			ow.setSerializationInclusion(Include.NON_NULL);
			String jsonString =ow.writeValueAsString(item);
			
		return jsonString;
	}
	

	
	private RootObject convertToObject(TAISSearchXMRules selectedRule){
		TAISSearchXMRules rules = selectedRule;
		ObjectMapper mapper = new ObjectMapper();
		RootObject jsonMapper =null;
		if(rules!=null){
			try {
				jsonMapper = mapper.readValue(rules.getRule(), RootObject.class);
			} catch (IOException e) {
				
				e.printStackTrace();
			}
		}
		return jsonMapper;
	}
	
	private TAISSearchXMRules getRule(RequestInput requestInput){
		List<String> listOfFactes = requestInput.getSelectedFacetsList();
		String searchTerm=requestInput.getSearchTerm();
		String contentType=requestInput.getContentType();
	//	if(listOfRules ==null || listOfRules.size()==0){
		listOfRules = ((RulesDAOImpl)getRulesDao()).getAllRules();
		//}
		Map<String, TAISSearchXMRules> rulesMap = new HashMap<>();
		Map<String, TAISSearchXMRules> rulesMapWithTrigger = new HashMap<>();
		for(TAISSearchXMRules rule : listOfRules){
			String triggerCondition = rule.getRuleTrigger();
			if(!StringUtils.isEmpty(triggerCondition) &&triggerCondition.contains(";")){
				//triggerCondition.split(";");
				for(String str : triggerCondition.split(";")){
					rulesMap.put(str, rule);
				}
			}else if(!StringUtils.isEmpty(triggerCondition)){
				rulesMap.put(triggerCondition, rule);
			}
			
			if(!StringUtils.isEmpty(triggerCondition)){
				rulesMapWithTrigger.put(triggerCondition, rule);
			}
		}
		
		if(rulesMapWithTrigger.containsKey(contentType)){
			System.out.println("Type  Ahead rules :"+rulesMapWithTrigger.get(contentType));
			return rulesMapWithTrigger.get(contentType);
		}
		
		if(rulesMapWithTrigger.containsKey(searchTerm)){
			System.out.println("Search Term rules :"+rulesMapWithTrigger.get(searchTerm));
			return rulesMapWithTrigger.get(searchTerm);
		}
		//String inputString =inputTrigger;
		
//		if(!StringUtils.isEmpty(inputString) && inputString.contains(",")){
//			for(String str : inputString.split(",")){
//				listOfFactes.add(str);
//			}
//			
//		}else if(!StringUtils.isEmpty(inputString) ){
//			listOfFactes.add(inputString);
//		}
		
		
		//loop to compare input String with trigger Condition
		Map <Integer, List<String>> matchingMap = new HashMap<Integer,List<String>>();
		for(String triggerCondition : rulesMapWithTrigger.keySet() ){
			List<String> listOfTrigger = new ArrayList<String>();
			if(!StringUtils.isEmpty(triggerCondition) &&triggerCondition.contains(",")){
				triggerCondition.split(",");
				for(String str : triggerCondition.split(",")){
					listOfTrigger.add(str);
				}
			}else if(!StringUtils.isEmpty(triggerCondition)){
				listOfTrigger.add(triggerCondition);
			}
			int matchCounter =0;
			System.out.println("Input String :"+listOfFactes);
			System.out.println("Rule Trigger :"+listOfTrigger);
			for(String strTrigger : listOfTrigger){
				if(listOfFactes.contains(strTrigger)){
					matchCounter++;
				}
			}
			//System.out.println("Match Couter :"+matchCounter);
			if(matchCounter>0){
				List<String> triggersList = matchingMap.get(matchCounter);
				if(triggersList ==null ){
					triggersList = new ArrayList<String>();
					matchingMap.put(matchCounter,triggersList);
				}
				triggersList.add(triggerCondition);
			}
		}
		if(matchingMap!=null && matchingMap.keySet()!=null&& matchingMap.keySet().size()>0){
			int max = Collections.max(matchingMap.keySet());
			System.out.println(matchingMap);
			List<String> selectedTrigger= matchingMap.get(max);
			if(selectedTrigger==null || selectedTrigger.size()==0) {
				return rulesMapWithTrigger.get("All");
			}else{
				
				List<TAISSearchXMRules> matchedrules = new ArrayList<TAISSearchXMRules>();
				for(String str : selectedTrigger){
					matchedrules.add(rulesMapWithTrigger.get(str));
					
				}
				if(rulesMapWithTrigger.get("All")!=null){
					matchedrules.add(rulesMapWithTrigger.get("All"));
				}
				Collections.sort(matchedrules);
				System.out.println("All rules :"+matchedrules);
				return (TAISSearchXMRules)matchedrules.get(0);
			}
		}else{
			return rulesMapWithTrigger.get("All");
		}
		
		//rulesMapWithTrigger.get
		
		//return null;
	}

	private ResponseItem parseRule(RequestManager manager){
		//System.out.println("parseRule....");
		//SolrHandlerFactory handlerFactory = getHandlerFactory();
		ResponseItem item = new ResponseItem();
		System.out.println("Request Input :"+manager.getInputMap());
		List<AbstractHandler> listOfHandlers = new ArrayList<AbstractHandler>();
		if(manager.getJasonObject()!=null){
			List<Widget> widgetsList =  manager.getJasonObject().getConfigurations().getWidgetList();
			for(int i =0; i<widgetsList.size();i++){
				Widget widget = widgetsList.get(i);
				AbstractHandler handler = getHandlerFactory().getHandler(widget.getWidgetName());
				handler.setWidgetConfig(widget);
				listOfHandlers.add(handler);
			}
			SolrQuery query = new SolrQuery();
			String globalFilter=getSolrGlobalParameter().getGlobalPramMap().get("globalFilter");
			String parserType=getSolrGlobalParameter().getGlobalPramMap().get("solrParserType");
			query.setQuery(manager.getRequestInput().getSearchTerm());
			query.set("defType", parserType);
			query.setFilterQueries(globalFilter);
			for(AbstractHandler abstractHandler : listOfHandlers){
				System.out.println("Calling pre process Handlers....."+abstractHandler.getClass());
				abstractHandler.setManager(manager);
				abstractHandler.preProcess(query);
				//abstractHandler.execute();
			}
			QueryResponse resItem =null;
			//Map 
			item = new ResponseItem();
			
			for(AbstractHandler abstractHandler : listOfHandlers){
//				//abstractHandler.preProcess(query);
//				//if(resItem==null){
//					System.out.println(abstractHandler.getWidgetConfig().getName()+"   "+abstractHandler.getHandlerQuery());
//					resItem = abstractHandler.execute(abstractHandler.getHandlerQuery());
////				}else if(abstractHandler.isExecuteAlways()){
////					System.out.println(abstractHandler.getWidgetConfig().getName()+"   "+abstractHandler.getHandlerQuery());
////					resItem = abstractHandler.execute(abstractHandler.getHandlerQuery());
////				}
//					
//				
//				abstractHandler.setResponse(resItem);
				item.put(abstractHandler.getWidgetConfig().getName(), abstractHandler.process());
			}		
			
		}
		return item;
	}


	public SolrHandlerFactory getHandlerFactory() {
		return handlerFactory;
	}

	public void setHandlerFactory(SolrHandlerFactory handlerFactory) {
		this.handlerFactory = handlerFactory;
	}
	
	
}
