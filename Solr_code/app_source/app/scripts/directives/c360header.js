define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:c360Header
   * @description
   * # c360Header
   */
  var app = angular.module('c360App.directives.C360Header', []);
  app.config(function($httpProvider) {
    //Enable cross domain calls
    $httpProvider.defaults.useXDomain = true;
    $httpProvider.defaults.withCredentials = true;
  });
  app.constant('config', {
    appName: 'Bright Scoop',
    appVersion: 0.1,
    apiUrl: 'http://24.173.98.44:8080/'
    //apiUrl: 'http://52.36.76.85:8080/'
    //apiUrl: 'http://10.178.111.54:8080/admin/service/v1/'
    //apiUrl: '/admin/service/v1/'
  });
  app.directive('c360Header', ['UserService','$location',function (userService,$location) {
    return {
      templateUrl: './views/directives/header.html',
      restrict: 'E',
      scope: { },
      transclude: true,
      replace: true,
      link: function postLink(scope) {
        scope.$on('user_object.update', function () {
          scope.profile = userService.getUserObject();
          scope.status = userService.getUserStatus();
          if(scope.profile && scope.profile.userRole &&scope.profile.userRole.roleName=== 'SYSTEM_ADMIN'){
            userService.getAccounts(function(data){
              if(data && data.accounts) {
                scope.accounts = data.accounts;
                for (var i = 0; i < scope.accounts.length; i++) {
                  var obj = scope.accounts[i];
                  if(scope.profile.accountId === obj.accountId){
                    scope.selectedAccount = obj;
                    break;
                  }
                }
              }
            });
          }
        });
        scope.switchAccount = function(account){
          var x = window.confirm('Are you sure to switch the account?');
          if(x){
            userService.changeAccount(account,function(){
              userService.refreshUser(function(){
                scope.selectedAccount = account;
                $location.path('/dashboard');
              });
            });
          }
        };
      }
    };
  }]);
});