/*jshint unused: vars */
define(['angular', 'angular-mocks', 'app'], function(angular, mocks, app) {
  'use strict';

  describe('Service: reportConstants', function () {

    // load the service's module
    beforeEach(module('c360App.services.ReportConstants'));

    // instantiate service
    var reportConstants;
    beforeEach(inject(function (_reportConstants_) {
      reportConstants = _reportConstants_;
    }));

    it('should do something', function () {
      expect(!!reportConstants).toBe(true);
    });

  });
});
