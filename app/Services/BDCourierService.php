<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class BDCourierService
{
    protected string $apiKey;
    protected string $baseUrl = 'https://bdcourier.com/api';

    public function __construct()
    {
        $this->apiKey = config('services.bdcourier.api_key');
    }

    /**
     * Check courier history by phone number.
     */
    public function checkByPhone(string $phone): array
    {
        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->apiKey,
                'Accept'        => 'application/json',
            ])->post("{$this->baseUrl}/courier-check?phone={$phone}");

            if ($response->failed()) {
                Log::error('BDCourier API failed', [
                    'status' => $response->status(),
                    'body'   => $response->body(),
                ]);
                return ['error' => 'API request failed with status ' . $response->status()];
            }

            return $response->json() ?? [];
        } catch (\Exception $e) {
            Log::error('BDCourier API exception: ' . $e->getMessage());
            return ['error' => $e->getMessage()];
        }
    }
}