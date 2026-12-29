<?php

namespace App\Enums;

enum MedicationPresentation: string
{
    case Pill = 'pill';
    case Capsule = 'capsule';
    case Caplet = 'caplet';
    case Dragee = 'dragee';
    case Softgel = 'softgel';
    case Chewable = 'chewable';
}
