<?php

namespace App\Enums;

enum MedicationMovementType: string
{
    case Initial = 'initial';
    case Intake = 'intake';
    case Restock = 'restock';
    case Adjustment = 'adjustment';
}
