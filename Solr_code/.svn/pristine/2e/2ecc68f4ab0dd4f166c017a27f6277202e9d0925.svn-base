package com.taistech.net.dao;

import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.UUID;

import org.apache.commons.lang3.StringUtils;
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

import com.taistech.net.model.TAISSearchXMRules;

/**
 * The Class UserDAOImpl.
 */
@Repository
@Transactional
public class RulesDAOImpl implements RulesDAO {

	/** The Constant logger. */
	private static final Logger logger = LoggerFactory.getLogger(RulesDAOImpl.class);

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



	/*
	 * (non-Javadoc)
	 * 
	 * @see com.taistech.net.dao.UserDAO#getAllRules()
	 */
	public List<TAISSearchXMRules> getAllRules() {
		Session session = sessionFactory.getCurrentSession();
		Criteria cr = session.createCriteria(TAISSearchXMRules.class);
		List<TAISSearchXMRules> rulesList = cr.list();
		return rulesList;
	}

	@Override
	public TAISSearchXMRules getRule(int ruleId) {
		Session session = sessionFactory.getCurrentSession();
		TAISSearchXMRules taisSearchXMRule = (TAISSearchXMRules)session.get(TAISSearchXMRules.class, ruleId);
		return taisSearchXMRule;
	}

}
