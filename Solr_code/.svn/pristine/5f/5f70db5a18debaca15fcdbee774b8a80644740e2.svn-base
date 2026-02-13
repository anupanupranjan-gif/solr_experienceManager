/*jshint unused: vars */
require.config({
  paths: {
    angular: '../../bower_components/angular/angular',
    'angular-animate': '../../bower_components/angular-animate/angular-animate',
    'angular-cookies': '../../bower_components/angular-cookies/angular-cookies',
    'angular-mocks': '../../bower_components/angular-mocks/angular-mocks',
    'angular-resource': '../../bower_components/angular-resource/angular-resource',
    'angular-route': '../../bower_components/angular-route/angular-route',
    'angular-sanitize': '../../bower_components/angular-sanitize/angular-sanitize',
    'angular-touch': '../../bower_components/angular-touch/angular-touch',
    bootstrap: '../../bower_components/bootstrap/dist/js/bootstrap',
    jquery: '../../bower_components/jquery/dist/jquery',
    parsleyjs: '../../bower_components/parsleyjs/dist/parsley',
    'bootstrap-select': '../../bower_components/bootstrap-select/dist/js/bootstrap-select',
    multiselect: '../../bower_components/multiselect/js/jquery.multi-select',
    datepicker: '../../bower_components/angular-bootstrap-datepicker/dist/angular-bootstrap-datepicker',
    'angular-bootstrap-datepicker': '../../bower_components/angular-bootstrap-datepicker/dist/angular-bootstrap-datepicker.min',
    'angular-ui-sortable': '../../bower_components/angular-ui-sortable/sortable',
    'jquery-ui': '../../bower_components/jquery-ui/jquery-ui',
    d3: '../../bower_components/d3/d3',
    nvd3: '../../bower_components/nvd3/build/nv.d3',
    'angular-nvd3': '../../bower_components/angular-nvd3/dist/angular-nvd3',
    'd3-funnel': '../../bower_components/d3-funnel/dist/d3-funnel'
  },
  shim: {
    angular: {
      deps: [
        'jquery'
      ],
      exports: 'angular'
    },
    'angular-route': [
      'angular'
    ],
    'angular-cookies': [
      'angular'
    ],
    'angular-sanitize': [
      'angular'
    ],
    'angular-resource': [
      'angular'
    ],
    'angular-animate': [
      'angular'
    ],
    'angular-touch': [
      'angular'
    ],
    'angular-ui-sortable': [
      'angular',
      'jquery',
      'jquery-ui'
    ],
    'angular-nvd3': [
      'angular',
      'd3',
      'nvd3'
    ],
    'd3-funnel': [
      'd3'
    ],
    nvd3: [
      'angular',
      'd3'
    ],
    bootstrap: [
      'jquery'
    ],
    datepicker: [
      'jquery',
      'bootstrap',
      'angular'
    ],
    parsleyjs: [
      'jquery'
    ],
    multiselect: [
      'jquery'
    ],
    'angular-mocks': {
      deps: [
        'angular'
      ],
      exports: 'angular.mock'
    }
  },
  priority: [
    'angular'
  ],
  packages: [

  ]
});

//http://code.angularjs.org/1.2.1/docs/guide/bootstrap#overview_deferred-bootstrap
window.name = 'NG_DEFER_BOOTSTRAP!';

require([
  'angular',
  'app',
  'angular-route',
  'angular-cookies',
  'angular-sanitize',
  'angular-resource',
  'angular-animate',
  'angular-touch'
], function(angular, app, ngRoutes, ngCookies, ngSanitize, ngResource, ngAnimate, ngTouch) {
  'use strict';
  /* jshint ignore:start */
  var $html = angular.element(document.getElementsByTagName('html')[0]);
  /* jshint ignore:end */
  angular.element().ready(function() {
    angular.resumeBootstrap([app.name]);
  });
});
