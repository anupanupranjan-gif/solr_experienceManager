define(['angular','angular-nvd3'], function (angular) {
  'use strict';

  /**
   * @ngdoc directive
   * @name c360App.directive:lineGraph
   * @description
   * # lineGraph
   */
  angular.module('c360App.directives.LineGraph', ['nvd3'])
    .directive('lineGraph', function () {
      return {
        templateUrl: './views/directives/lineGraph.html',
        restrict: 'E',
        scope: {
          graphData : '=',
          graphOptions : '='
        },
        link: function postLink(scope) {
          var defaultOptions = {
            'chart': {
              'type': 'lineChart',
              'height': 300,
              'margin': {
                'top': 20,
                'right': 20,
                'bottom': 100,
                'left': 100
              },
              'useInteractiveGuideline': true,
              'dispatch': {},
              'xAxis': {
                'axisLabel': '',
                tickFormat: function(d) {
                  return scope.graphData[0].values[d].label;
                },
                showMaxMin: false
              },
              'yAxis': {
                'axisLabel': '',
                'axisLabelDistance': -10
              }
            },
            'title': {
              'enable': true,
              'text': ''
            }
          };
          scope.graphOptions = scope.graphOptions || {};
          scope.graphOptions  = angular.merge({},defaultOptions,scope.graphOptions);
        }
      };
    });
});
