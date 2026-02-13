define(['angular','jquery','bootstrap-select','multiselect','angular-dragdrop'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:UpdateWidgetCtrl
   * @description
   * # UpdateWidgetCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.UpdateWidgetCtrl', ['ng-bootstrap-datepicker','ngDragDrop'])
    .controller('UpdateWidgetCtrl', ['$rootScope','$scope','$routeParams','$location','$filter','$timeout','UserService',function ($rootScope,$scope,$routeParams,$location,$filter,$timeout,userService) {
      $scope.fetch = true;
      $scope.mode = $routeParams.mode;
      var that = this;
      var y = new Date();
      that.dateOptions = {
        clearBtn: true,
        autoClose: true,
        todayHighlight: true,
        todayBtn : 'linked',
        //endDate : $filter('date')(y,'MM/dd/yyyy'),
        startDate : $filter('date')(y,'MM/dd/yyyy')
      };
      that.currentWidget = null;
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin');
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          if(!$routeParams.id){
            window.alert('Missing Id');
            $location.path('/widgets');
          } else {
            userService.getAllRules(function(data){
              if(data){
                that.rules = data;
              }
            });
            if($routeParams.mode === 'update') {
              that.widgetId = $routeParams.id;
              that.fetchWidget();
            } else if($routeParams.mode === 'create') {
              that.currentWidget = {
                'accountId':$scope.profile.accountId,
                'boostRules' : [],
                'burryRules' : [],
                'exactMatchRules':[]
              };
              userService.getAccount(function(data){
                for (var i = 0; i < data.widgetTypes.length; i++) {
                  var obj = data.widgetTypes[i];
                  if(obj.widgetTypeId === $routeParams.id){
                    that.currentWidget.widgetType = obj;
                    break;
                  }
                }
                console.log(that.currentWidget);
              });
            }
          }
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
      this.fetchWidget = function(){
        $scope.fetch = true;
        userService.getWidget({'accountId':$scope.profile.accountId,'widgetId':that.widgetId},function(data){
          $scope.fetch = false;
          if(data) {
            that.currentWidget = {
              accountId : $scope.profile.accountId,
              widgetId : that.widgetId,
              title : data.title,
              widgetType : data.widgetType,
              numOfItems : data.numOfItems,
              boostRules : that.extractRules(data.boostRules),
              burryRules : that.extractRules(data.burryRules),
              exactMatchRules : that.extractRules(data.exactMatchRules)
            };
            $timeout(function(){
              //$('#my-select,#my-select1,#my-select2').multiSelect();
            });
          }
          if(that.currentWidget === null) {
            window.alert('Missing Id');
            $location.path('/widget');
          }
        });
      };
      this.extractRules = function(array){
        var newArray = [];
        for (var i = 0; i < array.length; i++) {
          var obj = array[i];
          newArray.push(obj.ruleId+'');
        }
        return newArray;
      };
      this.formatRuleUpdateObject = function(obj){
        obj.exactMatchRules = this.checkRuleProperty(obj.exactMatchRules);
        obj.boostRules = this.checkRuleProperty(obj.boostRules);
        obj.burryRules = this.checkRuleProperty(obj.burryRules);
        return obj;
      };
      this.checkRuleProperty = function(array){
        var newArray = [];
        for (var i = 0; i < array.length; i++) {
          var obj = array[i];
          if(typeof obj === 'string'){
            obj = {
              'ruleId':obj
            };
          }
          newArray.push(obj);
        }
        return newArray;
      };
      this.updateWidget = function(){
        userService.updateWidget(that.formatRuleUpdateObject(that.currentWidget),function(data){
          if(!data.error) {
            window.alert('Widget '+$scope.mode === 'update' ? 'updated' : 'created'+' successfully');
            $location.path('/widgets');
          } else {
            window.alert('Something went wrong');
          }
        });
      };
    }]);
});
