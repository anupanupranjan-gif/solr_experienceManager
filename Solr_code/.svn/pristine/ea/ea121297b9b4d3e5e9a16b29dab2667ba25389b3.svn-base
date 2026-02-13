define(['angular','jquery','bootstrap-select','multiselect','angular-ui-sortable'], function (angular,$) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:UpdateWidgetCtrl
   * @description
   * # UpdateWidgetCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.UpdateWidgetCtrl', ['ng-bootstrap-datepicker','ui.sortable'])
    .controller('UpdateWidgetCtrl', ['$rootScope','$scope','$routeParams','$location','$filter','$timeout','UserService',function ($rootScope,$scope,$routeParams,$location,$filter,$timeout,userService) {
      $scope.fetch = true;
      $scope.mode = $routeParams.mode;
      $scope.sortableOptions = {
        //placeholder: "app-ph",
        connectWith: '.rules',
        /*start: function(event, ui){

        },*/
        beforeStop: function(event, ui){
          // on drop change the category if needed
          var $helper = $(ui.helper[0]);
          var movedApp = that.findAppById(that.rules, $helper.data('id'));
          if (movedApp) {
            var newColumn = ui.helper.parent()[0].getAttribute('app-column');
            if (movedApp.type !== newColumn) {
              movedApp.type = newColumn;
            }
            that.updateIndexes($helper);
            $timeout(function(){
              $scope.$apply();
            },0);
          }
        }
      };

      this.updateIndexes = function(element){
        var items = element.siblings().add(element);
        items.each(function(){
          var $c = $(this);
          var iD = $c.attr('data-id');
          if(iD){
            var obj = that.findAppById(that.rules, iD);
            obj.index = $c.index();
          }
        });
      };
      var that = this;
      this.resetRule = function(rule){
        rule.type = 'none';
        that.setRemainingRules();
      };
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
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          if(!$routeParams.id){
            window.alert('Missing Id');
            $location.path('/widgets');
          } else {
            userService.getAllRules(function(data){
              that.rules = data.rules || [];
              for (var i = 0; i < that.rules.length; i++) {
                var obj = that.rules[i];
                obj.type = 'none';
              }
              if($routeParams.mode === 'update') {
                that.widgetId = $routeParams.id;
                that.fetchWidget();
              } else if($routeParams.mode === 'create') {
                that.currentWidget = {
                  'accountId':$scope.profile.accountId,
                  'boostRules' : [],
                  'burryRules' : [],
                  'exclusions' : [],
                  'inclusions' : []
                };
                userService.getAccount(function(data){
                  for (var i = 0; i < data.account.widgetTypes.length; i++) {
                    var obj = data.account.widgetTypes[i];
                    if(obj.widgetTypeId === $routeParams.id){
                      that.currentWidget.widgetType = obj;
                      break;
                    }
                  }
                  that.setRemainingRules();
                });
              }
            });
          }
        }
      };
      this.setRemainingRules = function(){
        this.remainingRules = $filter('filter')(that.rules,{type:'none'});
        this.exclusions = $filter('filter')(that.rules,{type:'exclusion'});
        this.inclusions = $filter('filter')(that.rules,{type:'inclusion'});
        this.boostRules = $filter('filter')(that.rules,{type:'boost'});
        this.buryRules = $filter('filter')(that.rules,{type:'bury'});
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
            data = data.accountWidget;
            that.currentWidget = {
              accountId : $scope.profile.accountId,
              widgetId : that.widgetId,
              title : data.title,
              widgetType : data.widgetType,
              numOfItems : data.numOfItems,
              boostRules : data.boostRules,
              burryRules : data.burryRules,
              inclusions : data.inclusions,
              exclusions : data.exclusions
            };
            that.hideRules(that.currentWidget.exclusions,'exclusion');
            that.hideRules(that.currentWidget.inclusions,'inclusion');
            that.hideRules(that.currentWidget.boostRules,'boost');
            that.hideRules(that.currentWidget.burryRules,'bury');
            that.setRemainingRules();
          }
          if(that.currentWidget === null) {
            window.alert('Missing Id');
            $location.path('/widget');
          }
        });
      };
      this.hideRules = function(array,type){
        for (var i = 0; i < array.length; i++) {
          var obj = array[i];
          for (var j = 0; j < that.rules.length; j++) {
            var obj1 = that.rules[j];
            if(obj.ruleName === obj1.ruleName){
              obj1.type = type;
              obj1.index = i;
              break;
            }
          }
        }
      };
      this.formatRuleUpdateObject = function(obj){
        obj.exclusions = $filter('orderBy')(that.exclusions, '+index');
        obj.inclusions = $filter('orderBy')(that.inclusions, '+index');
        obj.boostRules = $filter('orderBy')(that.boostRules, '+index');
        obj.burryRules = $filter('orderBy')(that.buryRules, '+index');
        console.log(obj);
        return obj;
      };
      this.findAppById =function(appList, id){
        //IDs are unique so we know we'll only return one app or null
        var app= $.grep(appList, function(e){return e.ruleId === parseInt(id);})[0];
        if(app && app !== undefined) {
          return app;
        } else {
          return null;
        }
      };
      this.updateWidget = function(){
        userService.updateWidget(that.formatRuleUpdateObject(that.currentWidget),function(data){
          if(!data.error) {
            window.alert('Widget '+($scope.mode === 'update' ? 'updated' : 'created')+' successfully');
            $location.path('/widgets');
          } else {
            window.alert('Something went wrong');
          }
        });
      };
    }]);
});
