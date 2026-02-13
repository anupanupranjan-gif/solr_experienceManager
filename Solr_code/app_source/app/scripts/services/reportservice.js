define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc service
   * @name c360App.ReportService
   * @description
   * # ReportService
   * Service in the c360App.
   */
  angular.module('c360App.services.ReportService', [])
	.service('ReportService', ['UserService','RequestService',function (userService,requestService) {
      /*var sendGetRequest = function(name,callbackFn){
        requestService.sendGetRequest('report/'+name,callbackFn);
      };*/
      var sendPostRequest = function(name,params,callbackFn){
        var newParams = angular.copy(params) || {};
        newParams.accountId = userService.getUserObject().accountId;
        requestService.sendPostRequest('reporting/service/v1/reporting/'+name,newParams,callbackFn);
      };
      var getRevenue = function(data,callbackFn) {
        sendPostRequest('revenue',data,callbackFn);
      };

      var getSessionByHour = function(data,callbackFn) {
        sendPostRequest('sessionbyhour',data,callbackFn);
      };

      var getJSONReport = function(data,callbackFn){
        sendPostRequest('jsonreport',data,callbackFn);
      };
      var getDashBoardData = function(callbackFn){
        getJSONReport({'table':'StaticDashboard'},callbackFn);
      };
      var getProductSummary = function(data,callbackFn) {
        data.type = 'RevenueByProduct';
        sendPostRequest('productsummary',data,callbackFn);
      };

      var getSearchTermsTable = function(callbackFn) {
        var data = {};
        data.table = 'TopSearchTerms';
        getTableReport(data,callbackFn);
      };
      var getFunnelData = function(data,callbackFn){
        data.table = 'FunnelReport';
        sendPostRequest('jsonreport',data,callbackFn);
      };
      var getProductSummaryTable = function(data,callbackFn) {
        data.table = 'RevenueByProduct';
        getTableReport(data,callbackFn);
      };
      var getTableReport = function(data,callbackFn) {
        console.log(data);
        sendPostRequest('tablereport',data,callbackFn);
      };

      var getActiveSessionUsers = function(callbackFn) {
        sendPostRequest('activeSession',{'accountId':userService.getUserObject().accountId},callbackFn);
      };

      return {
        getRevenue : getRevenue,
        getProductSummary : getProductSummary,
        getActiveSessionUsers : getActiveSessionUsers,
        getSessionByHour : getSessionByHour,
        getProductSummaryTable : getProductSummaryTable,
        getFunnelData : getFunnelData,
        getSearchTermsTable : getSearchTermsTable,
        getJSONReport : getJSONReport,
        getDashBoardData : getDashBoardData,
        getTableReport : getTableReport
      };
      // AngularJS will instantiate a singleton by calling "new" on this function
    }]);
});
