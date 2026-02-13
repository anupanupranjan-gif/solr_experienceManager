define(['angular','d3'], function (angular,d3) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:sunBurst
   * @description
   * # sunBurst
   */
  angular.module('c360App.directives.SunBurst', [])
    .directive('sunBurst', function () {
      return {
        template: '<nvd3 options="graphOptions" data="graphData" api="api"></nvd3>',
        restrict: 'E',
        scope: {
          graphData : '=',
          graphOptions : '='
        },
        link: function postLink(scope) {
          var defaultOptions = {
            chart: {
              type: 'sunburstChart',
              height: 450,
              color: d3.scale.category20c(),
              duration: 250
            }
          };
          scope.graphOptions = scope.graphOptions || {};
          scope.graphOptions  = angular.merge({},defaultOptions,scope.graphOptions);
          console.log(scope.graphOptions);
        }
      };
    });
});
