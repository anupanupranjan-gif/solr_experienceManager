define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:bannerclause
   * @description
   * # bannerclause
   */
  angular.module('c360App.directives.BannerClause', [])
    .directive('bannerclause', ['$filter',function ($filter) {
      return {
        templateUrl: 'views/directives/bannerclause.html',
        restrict: 'E',
        scope: {
          conditionData : '=',
          availableConditions : '='
        },
        link: function postLink(scope) {
          scope.setClauseType = function(type){
            var opt;
            if(type !== '') {
              opt = $filter('filter')(scope.availableConditions,{'value':type});
              opt.notSelected = false;
            } else {
              opt = $filter('filter')(scope.availableConditions,{'value':scope.conditionData.type});
              opt.notSelected = true;
            }
          };
        }
      };
    }]);
});
