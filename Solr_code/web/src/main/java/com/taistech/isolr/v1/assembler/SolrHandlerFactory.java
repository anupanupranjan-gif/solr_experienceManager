package com.taistech.isolr.v1.assembler;

import org.springframework.beans.BeansException;
import org.springframework.context.ApplicationContext;
import org.springframework.context.ApplicationContextAware;

import com.taistech.rules.handlers.AbstractHandler;
import com.taistech.rules.handlers.DefaultHandler;

public class SolrHandlerFactory implements ApplicationContextAware {

	private ApplicationContext applicationContext;

	public ApplicationContext getApplicationContext() {
		return applicationContext;
	}

	public AbstractHandler getHandler(String widgetName) {
		System.out.println("getHandler....");
		Object handlers = applicationContext.getBean("WidgetHandler_" + widgetName);
		if (handlers != null && handlers instanceof AbstractHandler) {
			return (AbstractHandler) handlers;
		} else {
			return new DefaultHandler();
		}

	}

	@Override
	public void setApplicationContext(ApplicationContext pApplicationContext) throws BeansException {
		this.applicationContext = pApplicationContext;

	}
	
}
