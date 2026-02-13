package com.taistech.isolr.v1.controller;

import java.util.HashMap;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.hibernate.SessionFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.taistech.net.dao.RulesDAO;
import com.taistech.net.dao.RulesDAOImpl;



/**
 * @author TAISTech
 * 
 */
@RestController
@RequestMapping("/recommendation/v1")
public class RecommendationController {

	private static final Logger logger = LoggerFactory.getLogger(RecommendationController.class);
	
	/** The user dao. */
	@Autowired
	private RulesDAO rulesDao;

	@Autowired
	private SessionFactory sessionFactory;
	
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

	@RequestMapping("/products")
	public Map<String, String> productRecommendation(@RequestBody Map<String, Map<String, String>> data, final HttpServletRequest request,
			final HttpServletResponse response, final HttpSession session) {
			Map results = new HashMap<>();
			results.put("Test", "Test1");
			System.out.println(getRulesDao().getAllRules());
		return results;
	}
	

}
