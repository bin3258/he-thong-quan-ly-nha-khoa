<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('prescriptions', function (Blueprint $table) {
            $table->string('medicine_type')->nullable()->change();
            $table->string('dosage')->nullable()->change();
            $table->string('usage')->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('prescriptions', function (Blueprint $table) {
            $table->string('medicine_type')->nullable(false)->change();
            $table->string('dosage')->nullable(false)->change();
            $table->string('usage')->nullable(false)->change();
        });
    }
};
