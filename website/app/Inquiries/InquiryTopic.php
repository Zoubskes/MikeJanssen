<?php

namespace App\Inquiries;

enum InquiryTopic: string
{
    case Viewing = 'bezichtiging';
    case SearchPreferences = 'zoekwensen';
    case Residential = 'wonen';
    case Commercial = 'bedrijfsmatig';
    case Agricultural = 'agrarisch';
    case Advice = 'advies';
    case PropertyManagement = 'beheer';
    case Investment = 'belegging';
    case Other = 'overig';
}
