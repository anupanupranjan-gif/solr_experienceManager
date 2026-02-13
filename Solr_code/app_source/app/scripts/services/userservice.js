define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc service
   * @name c360App.UserService
   * @description
   * # UserService
   * Service in the c360App.
   */
  angular.module('c360App.services.UserService', [])
	.service('UserService', ['$rootScope','RequestService',function ($rootScope,requestService) {
      var status = false;
      var profile = {};
      var broadcast = function (state) {
        $rootScope.$broadcast('user_object.update', state);
      };
      var setUserObject = function (userObject) {
        profile = userObject;
        if(typeof profile !== 'undefined' && profile.email) {
          $rootScope.userRoleName = profile.userRole.roleName;
          setUserStatus(true);
        } else {
          setUserStatus(false);
        }
        broadcast(status);
      };
      var setUserStatus = function(newStatus){
        status = newStatus;
      };
      var checkUserStatus = function () {
        sendPostRequest('isLoggedIn',{},function(data){
          setUserStatus(data);
          if(data && !(profile && profile.email)){
            sendGetRequest('getUser',function (data) {
              setUserObject(data.user);
            });
          } else {
            broadcast(status);
          }
        });
      };
      var logoutUser = function(callbackFn){
        sendGetRequest('logout',function(data){
          status = false;
          callbackFn(data);
        });
      };
      var refreshUser = function(callback){
        sendGetRequest('getUser',function(data){
          setUserObject(data.user);
          callback(data.user);
        });
      };
      var getUsersByAccount = function(callback){
        sendGetRequest('getUsersByAccount',callback);
      };
      var getAllRules = function(callback){
        sendGetRequest('getAllRules',callback);
      };
      var getAccount = function(callback){
        sendPostRequest('getAccount',{'accountId':profile.accountId},callback);
      };

      var getWidgets = function(callback){
        sendPostRequest('getWidgetByAccount',{'accountId':profile.accountId},callback);
      };
      var getWidget = function(data,callback){
        sendPostRequest('getWidgetFromAccountWidget',data,callback);
      };
      var updateWidget = function(params,callbackFn){
        sendPostRequest('updateWidgetByAccount',params,callbackFn);
      };
      var updateAccount = function(data,callback){
        sendPostRequest('updateAccount',data,callback);
      };

      var getRoles = function(callback){
        sendGetRequest('getRoles',callback);
      };

      var getAllWidgets = function(callback){
        sendGetRequest('getAllWidget',callback);
      };

      var getAccounts = function(callback){
        sendGetRequest('getAccounts',callback);
      };
      var getUserObject = function (){
        return profile;
      };
      var getUserStatus = function (){
        return status;
      };
      var loginUser = function(params,callbackFn){
        sendPostRequest('login',params,callbackFn);
      };
      var forgotPassword = function(params,callbackFn){
        sendPostRequest('forgotpassword',params,callbackFn);
      };
      var changePassword = function(params,callbackFn){
        sendPostRequest('changepassword',params,callbackFn);
      };
      var changeAccount = function(params,callbackFn){
        sendPostRequest('changeAccount',params,callbackFn);
      };
      var createUser = function(params,callbackFn){
        sendPostRequest('createuser',params,callbackFn);
      };
      var updateUser = function(params,callbackFn){
        sendPostRequest('updateUser',params,callbackFn);
      };
      var updateProfile = function(params,callbackFn){
        sendPostRequest('updateProfile',params,callbackFn);
      };
      var deleteUser = function(userId,callbackFn){
        sendPostRequest('deleteuser',{'userId':userId},callbackFn);
      };
      var sendGetRequest = function(name,callbackFn){
        requestService.sendGetRequest('admin/service/v1/profile/'+name,function(data){
          if(typeof data === 'object'){
            callbackFn(data.data);
          } else {
            callbackFn(data);
          }
        });
      };
      var sendPostRequest = function(name,params,callbackFn){
        requestService.sendPostRequest('admin/service/v1/profile/'+name,params,function(data){
          if(typeof data === 'object'){
            callbackFn(data.data);
          } else {
            callbackFn(data);
          }
        });
      };
      // AngularJS will instantiate a singleton by calling "new" on this function
      return {
        getUsersByAccount: getUsersByAccount,
        getWidgets: getWidgets,
        getWidget: getWidget,
        getAccount: getAccount,
        updateAccount: updateAccount,
        setUserObject: setUserObject,
        getUserObject: getUserObject,
        getRoles: getRoles,
        getAllWidgets: getAllWidgets,
        getAllRules: getAllRules,
        getAccounts: getAccounts,
        getUserStatus: getUserStatus,
        setUserStatus: setUserStatus,
        checkUserStatus: checkUserStatus,
        logoutUser: logoutUser,
        loginUser: loginUser,
        forgotPassword: forgotPassword,
        changePassword: changePassword,
        changeAccount: changeAccount,
        createUser: createUser,
        deleteUser: deleteUser,
        updateUser: updateUser,
        updateProfile: updateProfile,
        updateWidget: updateWidget,
        refreshUser: refreshUser
      };
    }]);
});
