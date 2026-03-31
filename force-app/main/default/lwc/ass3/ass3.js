import { LightningElement, wire } from 'lwc';
import getTotalCases from '@salesforce/apex/CaseController.getTotalCases';
import getOpenCases from '@salesforce/apex/CaseController.getOpenCases';
import getClosedCases from '@salesforce/apex/CaseController.getClosedCases';
import getHighPriorityCases from '@salesforce/apex/CaseController.getHighPriorityCases';
import getMediumPriorityCases from '@salesforce/apex/CaseController.getMediumPriorityCases';
import getLowPriorityCases from '@salesforce/apex/CaseController.getLowPriorityCases';
import getCasesThisMonth from '@salesforce/apex/CaseController.getCasesThisMonth';
import getCasesByOrigin from '@salesforce/apex/CaseController.getCasesByOrigin';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
export default class Ass3 extends LightningElement {
    totalCases;
    openCases;
    highPriorityCases;
    lowPriorityCases;
    mediumPriorityCases;
    closedCases;
    casesThisMonth;
    casesByOriginData;
    casesByOriginColumns;

    // Getting total cases using Apex methods and handling errors with toast messages
    @wire(getTotalCases)
    wiredTotalCases({ error, data }) {
        if (data) {
            this.totalCases = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error loading total cases',
                message: error.message,
                variant: 'error',
            }));
        }
    }

    //Getting open cases using Apex methods and handling errors with toast messages
    @wire(getOpenCases)
    wiredOpenCases({ error, data }) {
        if (data) {
            this.openCases = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error loading open cases',
                message: error.message,
                variant: 'error',
            }));
        }
    }

    //Getting closed cases 
    @wire(getClosedCases)
    wiredClosedCases({ error, data }) {
        if (data) {
            this.closedCases = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error loading closed cases',
                message: error.message,
                variant: 'error',
            }));
        }
    }

    //Getting High Priority Cases
    @wire(getHighPriorityCases)
    wiredHighPriorityCases({ error, data }) {
        if (data) {
            this.highPriorityCases = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error loading high priority cases',
                message: error.message,
                variant: 'error',
            }));
        }
    }

    //Getting Medium Priority Cases
    @wire(getMediumPriorityCases)
    wiredMediumPriorityCases({ error, data }) {
        if (data) {
            this.mediumPriorityCases = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error loading medium priority cases',
                message: error.message,
                variant: 'error',
            }));
        }
    }

    //Getting Low Priority Cases
    @wire(getLowPriorityCases)
    wiredLowPriorityCases({ error, data }) {
        if (data) {
            this.lowPriorityCases = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error loading low priority cases',
                message: error.message,
                variant: 'error',
            }));
        }
    }

    //Getting Cases This Month
    @wire(getCasesThisMonth)
    wiredCasesThisMonth({ error, data }) {
        if (data) {
            this.casesThisMonth = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error loading cases this month',
                message: error.message,
                variant: 'error',
            }));
        }
    }


    //Getting Cases by Origin
    @wire(getCasesByOrigin)
    wiredCasesByOrigin({ error, data }) {
        if (data) {
            this.casesByOriginData = data.map(item => ({        // Mapping the data to match the column definitions
                Origin: item.Origin,
                CaseCount: item.total
            }));
            this.casesByOriginColumns = [                       // Defining columns for the data table
                { label: 'Origin', fieldName: 'Origin' },
                { label: 'Case Count', fieldName: 'CaseCount', type: 'number' }
            ];
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error loading cases by origin',
                message: error.message,
                variant: 'error',
            }));
        }
    } 
            



}